import React, { Component, useEffect, useMemo, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import type { CardState, Entry, Settings } from './types'
import {
  DEFAULT_SETTINGS, isVisible, isDue, isNew, makeCard, cardId,
  schedule, previewLabels, fuzzyEqual, isExactAnswer, diffChars, todayKey, normalize, levenshtein, ankiDiff,
} from './lib/srs'
import type { Rating } from './lib/srs'
import {
  loadCards, saveCards, loadSettings, saveSettings,
  loadDaily, saveDaily, loadUser, saveUser, exportAll,
  loadHistory, saveHistory, streak, goalPercent,
} from './lib/storage'
import type { User, DailyCounter } from './lib/storage'
import { ALL_WORDS, BY_ID, LEVELS, levelIndex } from './data'
import { useT, setText, homeText } from './lib/i18n'
import type { HomeKey } from './lib/i18n'
import { examText } from './lib/i18n'
import type { ExamKey } from './lib/i18n'
import { priceText } from './lib/i18n'
import type { PriceKey } from './lib/i18n'
import { fbText } from './lib/i18n'
import { home2 } from './lib/i18n'
import { catLabel, lifeAreasHint } from './lib/cats'
import type { Home2Key } from './lib/i18n'
import type { FbKey } from './lib/i18n'
import { verifyCode } from './lib/codes'
import { submitFeedback, feedbackAsText, loadFeedback } from './lib/feedback'
import { isAdmin, createCodes, listCodes, extendCode, setCodeStatus, createOrg, orgOverview, codesAsText } from './lib/admin'
import {
  PRICES_DE, PRICE_BUNDLE, PRICE_LIFETIME_ALL, FIELD_PACKS, PRICE_FIELD_PACK,
  FREE_INCLUDES, PRO_INCLUDES, COMPANY_TIERS, PAYMENT_METHODS,
  companyYearly, priceLabel, yearlySaving, formatCHF,
} from './lib/pricing'
import type { CodeRow, OrgRow } from './lib/admin'
import { touchCard, logReview, signInWithMagicLink, signInWithPassword, signUpWithPassword, setPassword, requestPasswordReset, signOut, getSession, consumeMagicLink, syncProgress, afterSignIn, fetchProfile, redeemCode, backendConfigured, errorText } from './lib/backend'
import type { BackendError } from './lib/backend'

/* ============================ Hilfen ============================ */

/* Vier Antworten fuer den Lueckentext: das richtige Wort plus drei Ablenker
   aus derselben Stufe. Ergebnis wird pro Karte zwischengespeichert, damit die
   Reihenfolge beim Tippen nicht springt. */
const GAP_CACHE = new Map<string, string[]>()

/**
 * Wortart-Heuristik. Entry hat kein pos-Feld, die Daten wurden ohne Wortart erzeugt.
 * Ohne diese Filterung landeten Distraktoren wie "das Buch" in "..., das stimmt."
 * (Renato 01.12.2026: "die Antwortmoeglichkeiten sind nicht gut").
 */
function wortart(w: string): 'nomen' | 'verb' | 'adj' | 'sonst' {
  const s = w.trim().toLowerCase()
  if (/^(der|die|das)\s/.test(s)) return 'nomen'
  if (/(ung|heit|keit|schaft|tion|taet|tät|enz|anz|nis|ismus|ling)$/.test(s)) return 'nomen'
  if (/(lich|ig|isch|bar|sam|los|voll|haft)$/.test(s)) return 'adj'
  if (/(en|eln|ern)$/.test(s) && s.length > 4) return 'verb'
  return 'sonst'
}

function gapChoicesFor(e: Entry): string[] {
  const key = e.id || e.de
  const hit = GAP_CACHE.get(key)
  if (hit) return hit
  const alle = ALL_WORDS.filter(w => w.level === e.level && w.de !== e.de)
  const art = wortart(e.de)
  // Bevorzugt gleiche Wortart - sonst ist die Auswahl nicht pruefbar, sondern Raterei.
  const gleich = alle.filter(w => wortart(w.de) === art)
  // Zu wenige Kandidaten derselben Wortart (z.B. nur 7 Adjektive in A2): dann lieber
  // GAR KEINE Auswahl als Ablenker mit falscher Wortart. Die Karte faellt automatisch
  // auf freie Texteingabe zurueck (OpenClaw-Entscheid 01.12.2026).
  if (gleich.length < 3) return []
  const pool = gleich
  if (!pool.length) return [e.de]
  const seed = key.split('').reduce((a, c) => (a * 33 + c.charCodeAt(0)) % 100003, 11)
  const picks: string[] = []
  let i = 0
  while (picks.length < 3 && i < 400) {
    const cand = pool[(seed + i * 977) % pool.length].de
    if (cand !== e.de && !picks.includes(cand)) picks.push(cand)
    i++
  }
  const out = [...picks, e.de].sort((a, b) => ((seed + a.length * 17) % 13) - ((seed + b.length * 17) % 13))
  GAP_CACHE.set(key, out)
  return out
}

const LANGS: { code: string; name: string }[] = [
  { code: 'en', name: 'English' }, { code: 'es', name: 'Español' },
  { code: 'fr', name: 'Français' }, { code: 'it', name: 'Italiano' },
  { code: 'pt', name: 'Português' }, { code: 'tr', name: 'Türkçe' },
  { code: 'ar', name: 'العربية' }, { code: 'ru', name: 'Русский' },
  { code: 'pl', name: 'Polski' }, { code: 'uk', name: 'Українська' },
]

const CAT_LABELS: Record<string, string> = {
  alltag: 'Alltag', behoerden: 'Behörden', arbeit: 'Arbeit', gesundheit: 'Gesundheit',
  wohnen: 'Wohnen', einkaufen: 'Einkaufen', reisen: 'Reisen', familie: 'Familie',
  bildung: 'Bildung', freizeit: 'Freizeit', telefon: 'Telefon', bank: 'Bank',
  gastro: 'Gastronomie', handwerk: 'Handwerk', technik: 'Technik', pflege: 'Pflege',
  logistik: 'Logistik', bau: 'Bau', buero: 'Büro', recht: 'Recht',
}

function speak(text: string, on: boolean) {
  if (!on || !('speechSynthesis' in window)) return
  try {
    const u = new SpeechSynthesisUtterance(text.replace('{{ }}', ''))
    u.lang = 'de-CH'
    u.rate = 0.9
    speechSynthesis.cancel()
    speechSynthesis.speak(u)
  } catch { /* still ok */ }
}

/* ============================ App ============================ */

type View = 'setup' | 'trainer' | 'stats' | 'settings' | 'admin' | 'preise' | 'exam'

export function App() {
  const [settings, setSettings] = useState<Settings>(DEFAULT_SETTINGS)
  // Muss VOR jedem fruehen return stehen (Hook-Reihenfolge, React #310).
  const t = useT(settings.native)
  const [cards, setCards] = useState<Record<string, CardState>>({})
  const [daily, setDaily] = useState<DailyCounter>({ date: todayKey(), newDone: 0, reviewDone: 0 })
  const [user, setUser] = useState<User | null>(null)
  const [view, setView] = useState<View>('setup')
  const [admin, setAdmin] = useState(false)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const s = loadSettings()
    setSettings(s)
    setCards(loadCards())
    setDaily(loadDaily(todayKey()))
    setUser(loadUser())
    setReady(true)
  }, [])

  // Sitzung aus Supabase wiederherstellen: Magic-Link-Rueckkehr pruefen, sonst
  // bestehende Sitzung laden. Danach Fortschritt mit der Cloud zusammenfuehren.
  useEffect(() => {
    if (!backendConfigured()) return
    let alive = true
    ;(async () => {
      const fromLink = consumeMagicLink()
      const session = fromLink ?? (await getSession())
      if (!alive || !session) return
      setUser({ email: session.email, name: session.email.split('@')[0] })
      saveUser({ email: session.email, name: session.email.split('@')[0] })
      const merged = await syncProgress()
      if (!alive) return
      if (merged?.cards) setCards(merged.cards)
      setAdmin(await isAdmin())
    })().catch(() => { /* offline: lokal weiter */ })
    return () => { alive = false }
  }, [])

  useEffect(() => {
    if (!ready) return
    document.documentElement.setAttribute('data-theme', settings.theme)
  }, [settings.theme, ready])

  // persist
  useEffect(() => { if (ready) saveSettings(settings) }, [settings, ready])
  useEffect(() => { if (ready) saveCards(cards) }, [cards, ready])
  // Signierten Zugangscode beim Start wiederherstellen (offline, ohne Konto).
  useEffect(() => {
    try {
      const raw = localStorage.getItem('ws_entitlement')
      if (!raw) return
      const p = JSON.parse(raw) as { exp?: string }
      if (p.exp && new Date(p.exp) >= new Date()) setSettings(s => ({ ...s, maxLevel: 'C2' }))
      else localStorage.removeItem('ws_entitlement')
    } catch { /* ignorieren */ }
  }, [ready])
  useEffect(() => { if (ready) saveDaily(daily) }, [daily, ready])

  if (!ready) return <div className="app" />

  const patch = (p: Partial<Settings>) => setSettings(s => ({ ...s, ...p }))

  return (
    <div className="app">
      <ErrorBoundary>
      <div className="topbar">
        <h1>Wortschatz</h1>
        <span className="spacer" />
        {view !== 'trainer' && (
          <button className="icon-btn" onClick={() => setView('stats')} title={t('progress')}>📊</button>
        )}
        {view !== 'exam' && view !== 'trainer' && (
          <button className="icon-btn" onClick={() => setView('exam')} title={t('exam')}>🎓</button>
        )}
        {view !== 'settings' && (
          <button className="icon-btn" onClick={() => setView('settings')} title={t('settings')}>⚙️</button>
        )}
        {view !== 'setup' && view !== 'trainer' && (
          <button className="icon-btn" onClick={() => setView('setup')} title={t('home')}>🏠</button>
        )}
        {admin && view !== 'admin' && (
          <button className="icon-btn" onClick={() => setView('admin')} title={t('admin')}>🔑</button>
        )}
        {view !== 'preise' && (
          <button className="icon-btn" onClick={() => setView('preise')} title={t('prices')}>💳</button>
        )}
      </div>

      {view === 'setup' && <Setup settings={settings} patch={patch} user={user}
        setUser={setUser} setCards={setCards} onStart={() => setView('trainer')} />}
      {view === 'trainer' && <Trainer settings={settings} patch={patch} cards={cards} setCards={setCards}
        daily={daily} setDaily={setDaily} onExit={() => setView('setup')} />}
      {view === 'exam' && <Exam settings={settings} onBack={() => setView('setup')} />}
      {view === 'stats' && <Stats cards={cards} settings={settings} onBack={() => setView('setup')} />}
      {view === 'settings' && <SettingsView settings={settings} patch={patch} user={user}
        setUser={setUser} onBack={() => setView('setup')} />}
      {view === 'admin' && <AdminView onBack={() => setView('setup')} />}
      {view === 'preise' && <PricingView settings={settings} user={user} onBack={() => setView('setup')} />}
      </ErrorBoundary>
    </div>
  )
}

/** Zeigt einen lesbaren Fehler statt einer schwarzen Seite (Renato 19.10.2026). */
class ErrorBoundary extends Component<{ children: ReactNode }, { err: Error | null }> {
  state = { err: null as Error | null }
  static getDerivedStateFromError(err: Error) { return { err } }
  render() {
    if (!this.state.err) return this.props.children
    return (
      <div className="container" style={{ padding: 24 }}>
        <div className="card">
          <h2>Da ist etwas schiefgelaufen</h2>
          <p className="subtle" style={{ wordBreak: 'break-word' }}>
            {String(this.state.err?.message ?? this.state.err)}
          </p>
          <button className="btn btn-primary btn-block" style={{ marginTop: 12 }}
            onClick={() => { this.setState({ err: null }); location.reload() }}>
            Neu laden
          </button>
        </div>
      </div>
    )
  }
}

/* ============================ Setup ============================ */

function Setup({ settings, patch, user, setUser, setCards, onStart }: {
  settings: Settings; patch: (p: Partial<Settings>) => void
  user: User | null; setUser: (u: User | null) => void
  setCards: React.Dispatch<React.SetStateAction<Record<string, CardState>>>
  onStart: () => void
}) {
  const h = (k: HomeKey) => homeText(settings.native, k)
  const h2 = (k: Home2Key) => home2(settings.native, k)
  const [email, setEmail] = useState('')
  const [name, setName] = useState('')
  const [authBusy, setAuthBusy] = useState(false)
  const [authMsg, setAuthMsg] = useState('')
  const [authMode, setAuthMode] = useState<'magic' | 'password' | 'signup'>('magic')
  const [admin, setAdmin] = useState(false)
  const [password, setPassword1] = useState('')
  const visible = useMemo(() => ALL_WORDS.filter(e => isVisible(e, settings)), [settings])

  const byLevel = LEVELS.map(l => ({
    l, n: visible.filter(e => e.level === l).length,
  }))

  return (
    <div className="container">
      <div className="card">
        <h2>{h('headline')}</h2>
        <p className="subtle">{h2('intro')}</p>

        <div className="field">
          <label>{setText(settings.native, 'nativeLang')}</label>
          <select className="select" value={settings.native}
            onChange={e => patch({ native: e.target.value })}>
            {LANGS.map(l => <option key={l.code} value={l.code}>{l.name}</option>)}
          </select>
        </div>

        <div className="field">
          <label>{h('whatLearn')}</label>
          <div className="chips">
            {(['rezeptiv', 'beides', 'produktiv'] as const).map(d => (
              <button key={d} className={`chip ${settings.direction === d ? 'on' : 'off'}`}
                onClick={() => patch({ direction: d })}>
                {d === 'rezeptiv' ? h2('dirU') : d === 'beides' ? h2('dirB') : h2('dirS')}
              </button>
            ))}
          </div>
          <p className="subtle" style={{ marginTop: 8, fontSize: 13 }}>
            {h2('dirHint')}
          </p>
        </div>

        <div className="field">
          <label>{h('myPlan')}</label>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 10 }}>
            {[10, 20, 30, 50].map(n => (
              <button key={n} className={`chip ${(settings.targetPerDay ?? 20) === n ? 'on' : 'off'}`}
                onClick={() => patch({ targetPerDay: n })}>
                {n} {h2('perDay')}
              </button>
            ))}
          </div>
          <div className="chips">
            {[3, 5, 6, 7].map(n => (
              <button key={n} className={`chip ${(settings.daysPerWeek ?? 5) === n ? 'on' : 'off'}`}
                onClick={() => patch({ daysPerWeek: n })}>
                {n} Tage/Woche
              </button>
            ))}
          </div>
          <p className="subtle" style={{ marginTop: 8, fontSize: 13 }}>
            {(settings.targetPerDay ?? 20)} Wörter an {(settings.daysPerWeek ?? 5)} Tagen pro Woche
            — das sind rund {Math.round((settings.targetPerDay ?? 20) * (settings.daysPerWeek ?? 5) / 7)} Wörter pro Tag im Schnitt.
          </p>
        </div>

        <div className="field">
          <label>{h('vocab')}</label>
          <div className="chips">
            {byLevel.map(b => (
              <span key={b.l} className="chip" style={{ background: 'var(--surface-2)' }}>
                {b.l}: {b.n}
              </span>
            ))}
          </div>
        </div>

        <button className="btn btn-primary btn-block" onClick={onStart} style={{ marginTop: 12 }}>
          Jetzt lernen
        </button>
      </div>

      <div className="card">
        <h2 style={{ fontSize: 17 }}>{h('signIn')}</h2>
        <p className="subtle" style={{ fontSize: 14 }}>
          Mit Konto ist dein Fortschritt auf jedem Gerät da. Ohne Konto bleibt er in diesem Browser.
        </p>
        {user ? (
          <div style={{ marginTop: 14, display: 'flex', alignItems: 'center', gap: 12 }}>
            <span className="chip on">{user.email}</span>
            <button className="btn btn-ghost" onClick={async () => { await signOut(); setUser(null) }}>{h('signOut')}</button>
          </div>
        ) : (
          <>
            <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
              {(['password', 'signup'] as const).map(m => (
                <button key={m} className={`btn ${authMode === m ? 'btn-primary' : 'btn-ghost'}`}
                  style={{ flex: 1, fontSize: 14 }}
                  onClick={() => { setAuthMode(m); setAuthMsg('') }}>
                  {m === 'password' ? 'Anmelden' : 'Registrieren'}
                </button>
              ))}
            </div>

            <div className="field">
              <label>E-Mail</label>
              <input className="answer-input" style={{ textAlign: 'left', fontSize: 16 }}
                value={email} onChange={e => setEmail(e.target.value)}
                placeholder="name@beispiel.ch" type="email" autoComplete="email" />
            </div>

            {(authMode === 'password' || authMode === 'signup') && (
              <div className="field">
                <label>Passwort</label>
                <input className="answer-input" style={{ textAlign: 'left', fontSize: 16 }}
                  value={password} onChange={e => setPassword1(e.target.value)}
                  placeholder="mindestens 8 Zeichen" type="password"
                  autoComplete={authMode === 'password' ? 'current-password' : 'new-password'} />
              </div>
            )}

            <button className="btn btn-primary btn-block"
              disabled={!email.includes('@') || (authMode === 'password' && password.length < 8) || authBusy}
              onClick={async () => {
                setAuthBusy(true); setAuthMsg('')
                try {
                  if (authMode === 'magic') {
                    await signInWithMagicLink(email)
                    setAuthMsg('Link verschickt. Öffne die E-Mail und klicke auf den Link — du landest wieder hier und bist angemeldet.')
                  } else if (authMode === 'password') {
                    const s = await signInWithPassword(email, password)
                    setUser({ email: s.email, name: s.email.split('@')[0] })
                    saveUser({ email: s.email, name: s.email.split('@')[0] })
                    setAuthMsg('')
                    setPassword1('')
                    // Cloud-Stand direkt nach dem Anmelden zusammenführen,
                    // damit vorhandener Fortschritt sofort da ist.
                    const cloud = await afterSignIn()
                    if (cloud) setCards(cloud)
                  } else {
                    const s = await signUpWithPassword(email, password)
                    setAuthMsg(s.needsConfirm
                      ? 'Konto angelegt. Bitte bestätige die E-Mail, die gerade verschickt wurde.'
                      : 'Konto angelegt — du bist angemeldet.')
                    if (!s.needsConfirm) {
                      const cur = await getSession()
                      if (cur) {
                        setUser({ email: cur.email, name: cur.email.split('@')[0] })
                        saveUser({ email: cur.email, name: cur.email.split('@')[0] })
                        const cloud = await afterSignIn()
                        if (cloud) setCards(cloud)
                      }
                    }
                    setPassword1('')
                  }
                } catch (err) {
                  const e = err as BackendError
                  const detail = (e as unknown as { detail?: string })?.detail
                  setAuthMsg(
                    detail === 'wrong_credentials' ? 'E-Mail oder Passwort stimmt nicht. Noch kein Passwort gesetzt? Dann «Passwort vergessen» nutzen oder den Link-Weg wählen.'
                    : detail === 'weak_password' ? 'Passwort zu schwach — mindestens 8 Zeichen.'
                    : detail === 'email_taken' ? 'Für diese E-Mail gibt es schon ein Konto. Melde dich an oder setze das Passwort zurück.'
                    : detail === 'email_not_confirmed' ? 'Bitte zuerst die E-Mail mit dem Bestätigungslink öffnen.'
                    : errorText(e?.code ?? 'network'))
                } finally { setAuthBusy(false) }
              }}>
              {authBusy ? 'Bitte warten …'
                : authMode === 'magic' ? 'Anmelde-Link per E-Mail schicken'
                : authMode === 'password' ? 'Mit Passwort anmelden'
                : 'Konto erstellen'}
            </button>

            {authMsg && <p className="subtle" style={{ marginTop: 8 }}>{authMsg}</p>}

            <div style={{ display: 'flex', gap: 10, marginTop: 14, flexWrap: 'wrap' }}>
              <button className="btn btn-ghost" style={{ fontSize: 14, textDecoration: 'underline' }}
                onClick={() => { setAuthMode(m => m === 'magic' ? 'password' : 'magic'); setAuthMsg('') }}>
                {authMode === 'magic' ? 'Lieber mit Passwort' : 'Lieber mit Link (ohne Passwort)'}
              </button>
              {authMode === 'password' && (
                <button className="btn btn-ghost" style={{ fontSize: 14, textDecoration: 'underline' }} onClick={async () => {
                    if (!email.includes('@')) { setAuthMsg('Bitte zuerst die E-Mail eintragen.'); return }
                    setAuthBusy(true); setAuthMsg('')
                    try { await requestPasswordReset(email); setAuthMsg('Zurücksetz-Mail verschickt — Link in der Mail öffnen.') }
                    catch (err) { setAuthMsg(errorText((err as BackendError)?.code ?? 'network')) }
                    finally { setAuthBusy(false) }
                  }}>Passwort vergessen</button>
              )}
            </div>
            <p className="subtle" style={{ fontSize: 12, marginTop: 6 }}>
              {authMode === 'magic'
                ? 'Kein Passwort nötig. Der Link ist 60 Minuten gültig.'
                : 'Mindestens 8 Zeichen. Das Konto gilt für alle Geräte.'}
            </p>
          </>
        )}
      </div>
    </div>
  )
}

/* ============================ Trainer ============================ */

interface QueueItem { entry: Entry; card: CardState; dir: 'rec' | 'prod'; kind: 'wort' | 'satz'; level?: string }

function Trainer({ settings, patch, cards, setCards, daily, setDaily, onExit }: {
  settings: Settings; patch: (p: Partial<Settings>) => void
  cards: Record<string, CardState>
  setCards: React.Dispatch<React.SetStateAction<Record<string, CardState>>>
  daily: DailyCounter; setDaily: React.Dispatch<React.SetStateAction<DailyCounter>>
  onExit: () => void
}) {
  const t = useT(settings.native)
  const [queue, setQueue] = useState<QueueItem[]>([])
  const [idx, setIdx] = useState(0)
  // Aktuelle Karte — bewusst hier oben, damit alle Hooks damit rechnen koennen.
  const current: QueueItem | undefined = queue[idx]
  const [revealed, setRevealed] = useState(false)
  const [typed, setTyped] = useState('')
  const [hint, setHint] = useState<null | boolean>(null)
  // Bei Klick auf eine Luecken-Option: kein Zeichen-Diff, sondern klares Urteil
  // (Renato 01.12.2026). setTyped wuerde den ganzen Satz farbig vergleichen.
  const [pickedGap, setPickedGap] = useState<string | null>(null)
  const [audioNudged, setAudioNudged] = useState(false)
  const [levelHits, setLevelHits] = useState(0)
  const [fbOpen, setFbOpen] = useState(false)
  const [startedAt, setStartedAt] = useState(Date.now())
  const [lastLevel, setLastLevel] = useState(0)
  const [sessionDone, setSessionDone] = useState(0)
  const [tick, setTick] = useState(0)
  // Lernplan-Anzeige im Trainer (Renato 23.10.2026): Tagesziel + Streak sichtbar,
  // damit das Ziel nicht nur in den Einstellungen steht.
  const [history, setHistory] = useState<Record<string, number>>(() => loadHistory())
  const dayTarget = Math.max(1, settings.targetPerDay ?? 20)
  const todayDone = history[todayKey()] || 0
  const serientage = streak(history, dayTarget)
  // Fehlerkartei (Renato 23.10.2026): falsch beantwortete Karten kommen am
  // Sessionende noch einmal — Korrekturlernen direkt nach dem Fehler.
  const [mistakes, setMistakes] = useState<QueueItem[]>([])
  const [inMistakeRound, setInMistakeRound] = useState(false)
  // Hoermodus (Renato 24.10.2026): Die Karte zeigt keine Schrift, das Wort wird
  // gesprochen, die Bedeutung wird aus vier Moeglichkeiten gewaehlt. Kein Server,
  // keine Kosten — die Sprachausgabe kommt aus dem Browser.
  const [hoeren, setHoeren] = useState(false)
  const [hoerWahl, setHoerWahl] = useState<string[]>([])
  const [hoerPick, setHoerPick] = useState<string | null>(null)
  const [levelErrors, setLevelErrors] = useState(0)
  // WICHTIG: Alle Hooks muessen VOR jedem fruehzeitigen return stehen,
  // sonst aendert sich die Hook-Reihenfolge und React rendert eine schwarze
  // Seite (Renato 19.10.2026). Darum stehen die Sprech-Zustaende hier oben.
  const [listening, setListening] = useState(false)
  const [speechErr, setSpeechErr] = useState('')
  const recRef = useRef<{ stop: () => void } | null>(null)
  // Bewertung: nur die exakte Uebereinstimmung zaehlt als richtig. Ein Tippfehler
  // wird als falsch gewertet und deutlich markiert (Renato 19.10.2026).
  const [typoClose, setTypoClose] = useState(false)
  const [matchScore, setMatchScore] = useState(0)

  // Saemtliche Hooks muessen VOR jedem fruehzeitigen return stehen und
  // duerfen nie von einer fehlenden Karte abhaengen (Renato 19.10.2026).
  const curEntry: Entry | undefined = current?.entry
  const curCard: CardState | undefined = current?.card
  const curDir = current?.dir ?? 'rec'
  const curKind = current?.kind ?? 'wort'
  // Zeigt die Karte eine Luecke? Dann ist das gesuchte Wort das Lueckenwort - NICHT
  // der ganze Satz. Vorher galt das nur bei dir==='rec'; produktive Karten ohne
  // Muttersprachen-Satz zeigen aber ebenfalls eine Luecke, und dort wurde "heiraten"
  // gegen "Sie wollen im naechsten Jahr heiraten." geprueft -> immer falsch
  // (Renato 01.12.2026).
  const lueckeAktiv = !curEntry
    ? false
    : curKind === 'satz' && curEntry.sentence.includes('{{ }}') &&
      (curDir === 'rec' || !curEntry.trSentence?.[settings.native])

  const checkTarget = !curEntry
    ? ''
    : lueckeAktiv
      ? (() => {
          const parts = curEntry.sentence.split('{{ }}')
          const full = curEntry.sentenceFull
          const before = parts[0] ?? ''
          const after = parts[1] ?? ''
          const gap = full.slice(before.length, full.length - after.length).trim()
          return gap || curEntry.de
        })()
      : curKind === 'satz'
        ? curEntry.sentenceFull
        : curDir === 'rec'
          ? (curEntry.tr[settings.native] ?? '')
          : curEntry.de


  // Wie stark stimmt die Eingabe mit der Lösung überein? (0..1, nur Anzeige)
  const typedMatch = useMemo(() => {
    const a = normalize(typed)
    const b = normalize(checkTarget)
    if (!a || !b) return 0
    if (a === b) return 1
    const d = levenshtein(a, b)
    return Math.max(0, 1 - d / Math.max(a.length, b.length))
  }, [typed, checkTarget])
  // Anki-artige Gegenüberstellung (nur Anzeige, keine Bewertung)
  const typedDiff = useMemo(
    () => ankiDiff(typed, checkTarget),
    [typed, checkTarget],
  )

  // Hoermodus: Wort beim Kartenwechsel hoeren, vier Bedeutungen vorbereiten.
  // Die Auswahl wird nicht gespeichert — sie entsteht bei jeder Karte neu.
  useEffect(() => {
    if (!hoeren || !curEntry) return
    const richtig = curEntry.tr[settings.native] || curEntry.de
    const falsch: string[] = []
    const pool = ALL_WORDS.filter(en => en.level === curEntry.level && en.id !== curEntry.id)
    for (let i = 0; i < pool.length && falsch.length < 3; i++) {
      const kandidat = pool[Math.floor(Math.random() * pool.length)]
      const w = kandidat.tr[settings.native] || kandidat.de
      if (w && w !== richtig && !falsch.includes(w)) falsch.push(w)
    }
    const alle = [richtig, ...falsch]
    for (let i = alle.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1))
      ;[alle[i], alle[j]] = [alle[j], alle[i]]
    }
    setHoerWahl(alle)
    setHoerPick(null)
    speak(curEntry.de, settings.audio)
  }, [hoeren, idx, current?.card.id])

  const hoerAntwort = (wahl: string) => {
    if (hoerPick) return
    setHoerPick(wahl)
    setRevealed(true)
  }

  // Timer für «fällig in»
  useEffect(() => {
    const t = setInterval(() => setTick(x => x + 1), 1000)
    return () => clearInterval(t)
  }, [])

  // Queue bauen
  useEffect(() => {
    setQueue(buildQueue(settings, cards, daily))
  }, [])


  useEffect(() => {
    setRevealed(false); setTyped(''); setHint(null); setTypoClose(false); setMatchScore(0); setPickedGap(null)
    setAudioNudged(false)
    if (current) {
      setStartedAt(Date.now())
      // Kein Auto-Audio mehr beim Kartenwechsel (Renato 18.10.2026):
      // erst nach Eingabe oder nach dem Aufdecken, sonst nur per Play-Knopf.
    }
  }, [idx, current?.card.id])

  if (!queue.length) {
    // Diagnose statt Sackgasse (Renato 18.10.2026): Der Nutzer muss sehen,
    // WARUM nichts kommt — und mit einem Klick weiterlernen können.
    const sichtbar = ALL_WORDS.filter(en => isVisible(en, settings)).length
    // Fehlerkartei vor der Abschlussmeldung (Renato 23.10.2026):
    // falsch beantwortete Karten kommen zuerst noch einmal dran.
    if (mistakes.length > 0 && !inMistakeRound) {
      return (
        <div className="container" style={{ display: 'grid', placeItems: 'center', minHeight: '60vh' }}>
          <div className="card" style={{ textAlign: 'center' }}>
            <h2>Fehlerkartei: {mistakes.length} Karten 🔁</h2>
            <p className="subtle">
              Diese Wörter hast du heute falsch beantwortet. Jetzt noch einmal —
              genau hier wirkt die Korrektur am besten.
            </p>
            <button className="btn btn-primary btn-block" style={{ marginTop: 14 }}
              onClick={() => { setInMistakeRound(true); setQueue(mistakes); setMistakes([]); setIdx(0); setRevealed(false); setTyped('') }}>
              Fehlerkartei starten
            </button>
            <button className="btn btn-secondary btn-block" style={{ marginTop: 8 }}
              onClick={() => setMistakes([])}>Später</button>
            <button className="btn btn-secondary btn-block" style={{ marginTop: 8 }} onClick={onExit}>Beenden</button>
          </div>
        </div>
      )
    }
    const grund = sichtbar === 0
      ? 'Deine Filter lassen gerade kein einziges Wort übrig (Lebensbereiche oder Regionen sind alle abgewählt).'
      : `Tageslimit erreicht: ${daily.newDone} neue Karten und ${daily.reviewDone} Wiederholungen heute.`
    return (
      <div className="container" style={{ display: 'grid', placeItems: 'center', minHeight: '60vh' }}>
        <div className="card" style={{ textAlign: 'center' }}>
          <h2>{t('noCards')}</h2>
          <p className="subtle">{grund}</p>
          <p className="subtle" style={{ fontSize: 13 }}>
            Sichtbare Wörter insgesamt: {sichtbar} · Warteschlange: {queue.length}
          </p>
          <button className="btn btn-primary btn-block" style={{ marginTop: 14 }}
            onClick={() => { setDaily(d => ({ ...d, newDone: 0, reviewDone: 0 })); setQueue(buildQueue(settings, cards, { ...daily, newDone: 0, reviewDone: 0 })) }}>
            Trotzdem weiterlernen
          </button>
          <button className="btn btn-secondary btn-block" style={{ marginTop: 8 }} onClick={onExit}>Zurück</button>
        </div>
      </div>
    )
  }

  const e = current.entry
  const nativeLang = settings.native

  const kindLabel = current.kind === 'satz' ? 'Beispielsatz' : 'Wort'
  const dirLabel = current.dir === 'rec' ? 'Deutsch → ' + langName(nativeLang) : langName(nativeLang) + ' → Deutsch'

  const front = current.dir === 'rec'
    ? (current.kind === 'wort' ? e.de : e.sentence.replace('{{ }}', '…'))
    : (current.kind === 'wort'
        ? (e.tr[nativeLang] ?? e.de)
        : (e.trSentence?.[nativeLang] ?? e.sentence.replace('{{ }}', '…')))

  // Loesungsseite (Renato 01.12.2026: "die Uebersetzung stimmt nicht"). Bei rezeptiven
  // Satzkarten war back = e.sentenceFull, also nochmal der deutsche Satz, der schon im
  // Prompt stand. Richtig ist die Uebersetzung in die Muttersprache; fehlt sie in den
  // Daten, bleibt der deutsche Satz als ehrlicher Fallback.
  const back = current.dir === 'rec'
    ? (current.kind === 'wort'
        ? (e.tr[nativeLang] ?? '—')
        // Satzuebersetzungen existieren in den Daten nicht (trSentence kommt in keiner
        // Wortliste vor). Statt den deutschen Satz zu wiederholen, der schon im Prompt
        // steht, zeigen wir die Uebersetzung des gesuchten Wortes (Renato 01.12.2026).
        : (e.trSentence?.[nativeLang] ?? e.tr[nativeLang] ?? e.sentenceFull))
    : (current.kind === 'wort' ? e.de : e.sentenceFull)

  const grade = (rating: Rating) => {
    const result = schedule(current.card, rating)
    const next = { ...result.card }
    if (rating === 'right' || rating === 'good' || rating === 'easy') {
      next.recCorrect = current.dir === 'rec' ? next.recCorrect + 1 : next.recCorrect
      next.prodCorrect = current.dir === 'prod' ? next.prodCorrect + 1 : next.prodCorrect
    }
    if (rating === 'wrong' || rating === 'again') {
      next.lapses += 1
    }
    // Produktion freischalten (Vorgabe 36)
    if (current.dir === 'rec' && current.kind === 'wort' && next.recCorrect >= 2
        && settings.direction !== 'rezeptiv') {
      const pid = cardId(e.id, 'prod', 'wort')
      if (!cards[pid]) {
        const prodCard = makeCard(e.id, 'prod', 'wort')
        prodCard.stage = 1
        prodCard.due = Date.now()
        setCards(c => ({ ...c, [pid]: prodCard }))
      }
    }
    // Satzkarte freischalten, sobald Wort sitzt
    if (current.kind === 'wort' && next.reps >= 3 && settings.cardTypes !== 'wort') {
      const sid = cardId(e.id, current.dir, 'satz')
      if (!cards[sid]) {
        const sc = makeCard(e.id, current.dir, 'satz')
        sc.stage = 1
        sc.due = Date.now()
        setCards(c => ({ ...c, [sid]: sc }))
      }
    }

    setCards(c => ({ ...c, [current.card.id]: next }))
    // Cloud-Sync: Zeitstempel pro Karte setzen (LWW) + Bewertung protokollieren.
    // Beides ist fail-silent — ohne Backend/Login bleibt alles lokal.
    touchCard(current.card.id)
    void logReview(current.card.id, rating)
    if (isNew(current.card)) setDaily(d => ({ ...d, newDone: d.newDone + 1 }))
    else setDaily(d => ({ ...d, reviewDone: d.reviewDone + 1 }))

    // Fehlerkartei: falsch beantwortete Karte für die Schlussrunde merken.
    // Ein Eintrag bleibt nur einmal drin, damit die Runde nicht endlos wird.
    if (rating === 'wrong' || rating === 'again') {
      setMistakes(m => (m.some(q => q.entry.id === e.id && q.dir === current.dir && q.kind === current.kind)
        ? m
        : [...m, { entry: e, card: next, dir: current.dir, kind: current.kind }]))
    }

    // Niveau-Leiter: richtig -> nächste Stufe, falsch -> auf dem Niveau bleiben
    // (Vorgabe Renato 18.10.2026): A1 haeufigstes -> richtig -> A2 haeufigstes -> ...
    const passed = rating === 'right' || rating === 'good' || rating === 'easy'
    const entryLvl = levelIndex(e.level)
    const curLvl = levelIndex(settings.maxLevel)
    // Leiter über Mastery statt über Einzelkarten (Evidenz-Audit 18.10.2026):
    // Aufsteigen erst, wenn das aktuelle Niveau wirklich sitzt — mindestens
    // 80 % der sichtbaren Wörter dieses Niveaus mit Intervall >= 21 Tagen.
    // Ein Fehler stuft NICHT mehr sofort herunter; erst drei Fehler in Folge
    // auf dem aktuellen Niveau führen eine Stufe zurück.
    if (passed) {
      setLevelErrors(0)
      if (entryLvl >= curLvl && curLvl < LEVELS.length - 1) {
        const lvlName = LEVELS[curLvl]
        const imNiveau = ALL_WORDS.filter(en => en.level === lvlName && isVisible(en, settings))
        const gefestigt = imNiveau.filter(en => {
          const c = cards[cardId(en.id, 'rec', 'wort')]
          return !!c && c.interval >= 21
        }).length
        const quote = imNiveau.length ? gefestigt / imNiveau.length : 0
        if (imNiveau.length >= 20 && quote >= 0.8) {
          patch({ maxLevel: LEVELS[curLvl + 1] })
          setLevelHits(0)
          setLevelErrors(0)
        } else {
          setLevelHits(n => n + 1)
        }
      }
    } else if (entryLvl >= curLvl) {
      // Fehler zählen nur auf dem aktuellen Niveau; drei in Folge -> eine Stufe zurück.
      setLevelErrors(n => {
        const k = n + 1
        if (k >= 3 && curLvl > 0) { patch({ maxLevel: LEVELS[curLvl - 1] }); return 0 }
        return k
      })
    }
    setLastLevel(entryLvl)

    const rest = queue.filter((_, i) => i !== idx)
    // Wenn sofort fällig (Nochmal/Falsch), wieder einfügen — randomisiert
    const delay = result.delayMs
    if (delay < 60 * 60 * 1000 && (rating === 'again' || rating === 'wrong' || rating === 'hard')) {
      const pos = Math.min(rest.length, 3 + Math.floor(Math.random() * 4))
      rest.splice(pos, 0, { ...current, card: next })
    }
    setQueue(rest)
    setIdx(0)
    setSessionDone(x => x + 1)
    // Tages-Historie: Grundlage für Tagesziel-Ring und Streak (Renato 23.10.2026).
    setHistory(h => {
      const key = todayKey()
      const next = { ...h, [key]: (h[key] || 0) + 1 }
      saveHistory(next)
      return next
    })
  }

  const reveal = () => {
    setRevealed(true)
    if (settings.audio && settings.audioMode === 'afterReveal' && !audioNudged) {
      setAudioNudged(true)
      speak(current.entry.de, true)
    }
  }

  // --- Sprechen: Spracherkennung im Browser (Web Speech API, kein Server, keine Kosten)
  const speechAvailable = typeof window !== 'undefined' &&
    Boolean((window as unknown as { SpeechRecognition?: unknown; webkitSpeechRecognition?: unknown }).SpeechRecognition ||
            (window as unknown as { webkitSpeechRecognition?: unknown }).webkitSpeechRecognition)

  const startListening = () => {
    if (!speechAvailable) { setSpeechErr('Dein Browser kann keine Sprache aufnehmen. Nutze Chrome oder Safari.'); return }
    const w = window as unknown as { SpeechRecognition?: new () => any; webkitSpeechRecognition?: new () => any }
    const Ctor = w.SpeechRecognition ?? w.webkitSpeechRecognition
    if (!Ctor) return
    const rec = new Ctor()
    rec.lang = 'de-CH'
    rec.interimResults = true
    rec.continuous = false
    rec.maxAlternatives = 1
    setSpeechErr('')
    setListening(true)
    rec.onresult = (ev: any) => {
      let text = ''
      for (let i = 0; i < ev.results.length; i++) text += ev.results[i][0].transcript + ' '
      setTyped(text.trim())
    }
    rec.onerror = (ev: any) => {
      setListening(false)
      setSpeechErr(ev?.error === 'not-allowed'
        ? 'Mikrofon nicht erlaubt. Im Browser die Berechtigung geben.'
        : ev?.error === 'no-speech' ? 'Nichts gehört — nochmals probieren.'
        : 'Aufnahme fehlgeschlagen.')
    }
    rec.onend = () => setListening(false)
    recRef.current = rec
    try { rec.start() } catch { setListening(false) }
  }

  const stopListening = () => {
    try { recRef.current?.stop() } catch { /* schon beendet */ }
    setListening(false)
  }

  // Lueckentext mit vier Antworten statt freiem Tippen (Renato 01.12.2026).
  // Bewusst KEIN Hook: oberhalb gibt es ein frühes return (leere Queue), ein Hook
  // danach würde die Hook-Reihenfolge brechen (React #310).
  // Eine Quelle der Wahrheit: lueckeAktiv (oben) entscheidet, ob die Karte eine Luecke
  // zeigt. Daran haengen sowohl die vier Antwort-Optionen als auch checkTarget.
  const gapOptions = e && lueckeAktiv ? gapChoicesFor(e) : []

  const pickGap = (wort: string) => {
    if (!e || revealed) return
    // Die Luecke im Satz ist flektiert ("Einbaukueche"), die Auswahl steht in der Grundform
    // ("die Einbaukueche"). Artikel abstreifen, dann vergleichen.
    const strip = (s: string) => normalize(s).replace(/^(der|die|das)\s+/, '').trim()
    // Die richtige Option IST e.de (gapChoicesFor mischt nur Distraktoren dazu).
    // Direkt dagegen pruefen, damit ein Fehler in checkTarget nie zu "falsch" fuehrt.
    const ok = strip(wort) === strip(e.de) || strip(wort) === strip(checkTarget)
    // Bewusst KEIN setTyped: sonst zeigt die Loesungsansicht den ganzen Satz Zeichen
    // fuer Zeichen, obwohl nur ein Wort gewaehlt wurde (Renato 01.12.2026).
    setPickedGap(wort)
    setHint(ok)
    setTypoClose(false)
    setRevealed(true)
    if (settings.audio && settings.audioMode === 'afterReveal' && !audioNudged) {
      setAudioNudged(true)
      speak(e.de, true)
    }
  }

  const checkTyped = () => {
    if (!typed.trim()) return
    const exact = isExactAnswer(typed, checkTarget)
    const close = !exact && checkTarget.length > 3 && fuzzyEqual(typed, checkTarget)
    setTypoClose(close)
    setHint(exact)
    setMatchScore(typedMatch)
    setRevealed(true)
    if (settings.audio && settings.audioMode === 'afterInput' && !audioNudged) {
      setAudioNudged(true)
      speak(current.entry.de, true)
    }
  }

  // Wo wird getippt? (Vorgabe 25/26 + 37: Satzproduktion braucht ein Eingabefeld)
  //  * produktive Wortkarte: Zielfremdsprache in Deutsch
  //  * produktive Satzkarte: ganzer Satz auf Deutsch
  //  * rezeptive Satzkarte: Lueckentext — das fehlende Wort wird ergaenzt
  const inputActive = settings.textInput && (
    (current.dir === 'prod' && (current.kind === 'wort' || current.kind === 'satz')) ||
    (current.dir === 'rec' && current.kind === 'satz')
  )



  const labels = previewLabels(current.card)
  const elapsed = Math.floor((Date.now() - startedAt) / 1000)

  if (!e) {
    return (
      <div className="container" style={{ padding: 24 }}>
        <div className="card">
          <h2>{t('loadError')}</h2>
          <p className="subtle">Interner Zustand: Position {idx}, Warteschlange {queue.length}.</p>
          <button className="btn btn-primary btn-block" style={{ marginTop: 12 }} onClick={onExit}>Zurück</button>
        </div>
      </div>
    )
  }

  return (
    <div className="trainer">
      <div className="trainer-top">
        <div className="counter"><span className="dot dot-new" />{Math.max(0, settings.newPerDay - daily.newDone)}</div>
        <div className="counter"><span className="dot dot-due" />{queue.length}</div>
        <div className="counter"><span className="dot dot-done" />{sessionDone}</div>
        <div className="counter goal-counter" title={`Tagesziel: ${dayTarget} Wörter`}>
          <span className="goal-ring" aria-hidden="true">
            <svg viewBox="0 0 36 36" width="16" height="16">
              <circle cx="18" cy="18" r="15" fill="none" stroke="var(--border)" strokeWidth="5" />
              <circle cx="18" cy="18" r="15" fill="none" stroke="var(--accent)" strokeWidth="5"
                strokeDasharray={`${(goalPercent(history, dayTarget) / 100) * 94.2} 94.2`}
                strokeLinecap="round" transform="rotate(-90 18 18)" />
            </svg>
          </span>
          {todayDone}/{dayTarget}
          {serientage > 1 && <span className="streak-badge" title={`${serientage} Tage in Folge`}>🔥 {serientage}</span>}
        </div>
        <span style={{ flex: 1 }} />
        {settings.timer && <span>{String(Math.floor(elapsed / 60)).padStart(2, '0')}:{String(elapsed % 60).padStart(2, '0')}</span>}
        <button className={`icon-btn ${hoeren ? 'on' : ''}`} title="Hörmodus: Wort hören, Bedeutung wählen"
          onClick={() => { setHoeren(v => !v); setRevealed(false); setTyped('') }}>🎧</button>
        <button className="icon-btn" onClick={onExit} title="Beenden">✕</button>
      </div>

      <div className="trainer-scroll">
      {hoeren ? (
        <div className="stage">
          <div className="flashcard">
            <div className="front-hint">Hören · {e.level}</div>
            <div style={{ textAlign: 'center', margin: '18px 0' }}>
              <button className="btn btn-primary" style={{ fontSize: 20, padding: '14px 28px' }}
                onClick={() => speak(e.de, true)}>🔊 Nochmals hören</button>
              <p className="subtle" style={{ marginTop: 10, fontSize: 13 }}>
                Was bedeutet dieses Wort?
              </p>
            </div>
            <div style={{ display: 'grid', gap: 8 }}>
              {hoerWahl.map(w => {
                const richtig = w === (e.tr[settings.native] || e.de)
                const gewaehlt = hoerPick === w
                const stil = !hoerPick ? 'btn-secondary'
                  : richtig ? 'btn-primary'
                  : gewaehlt ? 'btn-danger' : 'btn-secondary'
                return (
                  <button key={w} className={`btn ${stil} btn-block`}
                    style={{ opacity: hoerPick && !richtig && !gewaehlt ? 0.45 : 1 }}
                    onClick={() => hoerAntwort(w)}>
                    {w}{hoerPick && richtig ? ' ✓' : ''}{gewaehlt && !richtig ? ' ✗' : ''}
                  </button>
                )
              })}
            </div>
            {hoerPick && (
              <>
                <div className="divider" />
                <div className="front-word" style={{ fontSize: 26 }}>{e.de}</div>
                <div className="subtle" style={{ marginTop: 4 }}>{e.meaning}</div>
                <div className="meaning" style={{ marginTop: 8 }}>{e.sentenceFull}</div>
                <button className="btn btn-primary btn-block" style={{ marginTop: 14 }}
                  onClick={() => grade(hoerPick === (e.tr[settings.native] || e.de) ? 'right' : 'wrong')}>
                  Weiter
                </button>
              </>
            )}
          </div>
        </div>
      ) : (
      <div className="stage">
        <div className="flashcard">
          <div className="front-hint">{kindLabel} · {dirLabel} · {e.level}</div>
          <div className="front-row">
            <div className="front-word">{front}</div>
            <button className="icon-btn play-btn" title="Vorlesen" onClick={() => speak(current.entry.de, true)}>▶</button>
          </div>

          {!revealed && inputActive && gapOptions.length === 0 && (
            <>
            <input className={`answer-input ${hint === true ? 'correct' : hint === false ? 'wrong' : ''}`}
              autoFocus value={typed}
              onChange={ev => setTyped(ev.target.value)}
              onKeyDown={ev => { if (ev.key === 'Enter') checkTyped() }}
              placeholder={current.kind === 'satz' ? t('typeSentence') : t('typeAnswer')}
              autoComplete="off" autoCapitalize="off" spellCheck={false} />

            <div style={{ display: 'flex', gap: 8, marginTop: 8, alignItems: 'center' }}>
              <button className={`btn ${listening ? 'btn-primary' : 'btn-secondary'}`}
                style={{ flex: 1, fontSize: 14 }}
                onClick={listening ? stopListening : startListening}>
                {listening ? '● ' + t('listen') : '🎤 ' + t('speak')}
              </button>
            </div>
            {speechErr && <p className="subtle" style={{ fontSize: 12, marginTop: 6 }}>{speechErr}</p>}
            </>
          )}

          {revealed && (
            <>
              <div className="divider" />
              {pickedGap && (
                <div className={`gap-verdict ${hint ? 'ok' : 'bad'}`}>
                  {hint ? t('verdictOk') : `${t('verdictNo')} „${e.de}“`}
                </div>
              )}
              {hint !== null && !pickedGap && (
                <div>
                  {/* Anki-Darstellung (Renato 19.10.2026): Zeichen für Zeichen.
                      Kein Urteil, kein Prozentbalken — nur die Gegenüberstellung. */}
                  <div className="anki-diff">
                    <div className="anki-row">
                      <div className="anki-label">{t('yourInput')}</div>
                      <div className="anki-line">
                        {typedDiff.input.map((seg, k) => (
                          <span key={k} className={`anki-${seg.kind}`}>{seg.text}</span>
                        ))}
                      </div>
                    </div>
                    <div className="anki-row">
                      <div className="anki-label">{t('solution')}</div>
                      <div className="anki-line">
                        {typedDiff.target.map((seg, k) => (
                          <span key={k} className={`anki-${seg.kind}`}>{seg.text}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                  {/* Anki zeigt keine Prozentzahl — nur Grün/Rot/Grau. */}
                  <div className="subtle" style={{ fontSize: 12, marginTop: 6 }}>
                    Grün = getroffen · Rot = falsch getippt · Grau = fehlt
                  </div>
                </div>
              )}
              <button className="btn btn-secondary btn-block" style={{ marginTop: 10, fontSize: 13 }}
                onClick={() => { setFbOpen(v => !v) }}>
                ⚑ Fehler an dieser Karte melden
              </button>
              {fbOpen && <FeedbackCard settings={settings} current={e} />}
              <div className="front-row">
                <div className="answer">{back}</div>
                <button className="icon-btn play-btn" title="Vorlesen" onClick={() => speak(e.de, true)}>▶</button>
              </div>
              {current.kind === 'satz' && (
                <div className="answer-sentence">{e.sentenceFull}</div>
              )}
              {current.kind === 'wort' && settings.cardTypes !== 'satz' && (
                <>
                  <div className="meaning">{e.sentenceFull}</div>
                  {/* Satzuebersetzung (Renato 25.10.2026): Der Lerner muss den
                      Beispielsatz auch verstehen. Fehlt die Uebersetzung noch,
                      bleibt der deutsche Satz allein stehen. */}
                  {(() => {
                    const spr = (settings.explain && settings.explain !== 'auto')
                      ? settings.explain : settings.native
                    const u = e.trSentence?.[spr]
                    return u ? <div className="sentence-tr">{u}</div> : null
                  })()}
                </>
              )}
              {current.dir === 'rec' && (
                <div className="subtle" style={{ fontSize: 13 }}>
                  {(() => {
                    const lang = ((settings as any).explainLang && (settings as any).explainLang !== 'auto')
                      ? (settings as any).explainLang : settings.native
                    // A1-Erklaerungen sind neu erzeugt und geprueft; A2 wird gerade neu
                    // generiert (das alte Feld war verschoben) — bis dahin nur Deutsch.
                    const mt = e.level === 'A1' ? e.meaningTr?.[lang] : undefined
                    if (lang === 'de') return e.meaning
                    return mt || ''
                  })()}
                </div>
              )}
            </>
          )}

        </div>
      </div>
      )}
      </div>

      {/* Aktionsleiste: immer buendig am unteren Bildschirmrand (Renato 01.12.2026).
          Der Inhalt darueber scrollt unabhaengig, die Knoepfe bleiben erreichbar. */}
      <div className="actionbar">
        {!revealed && !hoeren && gapOptions.length > 0 && (
          <div className="gapbar">
            {gapOptions.map(w => (
              <button key={w} className="gap-opt" onClick={() => pickGap(w)}>{w}</button>
            ))}
          </div>
        )}
        {!revealed && !hoeren && gapOptions.length === 0 && !inputActive && (
          <button className="btn btn-primary btn-block" onClick={reveal}>
            {t('showAnswer')}
          </button>
        )}
        {!revealed && !hoeren && inputActive && gapOptions.length === 0 && (
          <button className="btn btn-primary btn-block" onClick={checkTyped} disabled={!typed.trim()}>
            Prüfen
          </button>
        )}
        {revealed && !hoeren && (
          settings.evalMode === 'einfach' ? (
            <div className="gradebar g2">
              <button className="grade g-again" onClick={() => grade('wrong')}>{t('wrong')}</button>
              <button className="grade g-good" onClick={() => grade('right')}>{t('right')}</button>
            </div>
          ) : (
            <div className="gradebar g4">
              <button className="grade g-again" onClick={() => grade('again')}>{t('again')}<small>{labels.again}</small></button>
              <button className="grade g-hard" onClick={() => grade('hard')}>{t('hard')}<small>{labels.hard}</small></button>
              <button className="grade g-good" onClick={() => grade('good')}>{t('good')}<small>{labels.good}</small></button>
              <button className="grade g-easy" onClick={() => grade('easy')}>{t('easy')}<small>{labels.easy}</small></button>
            </div>
          )
        )}
      </div>
    </div>
  )
}

function AdminView({ onBack }: { onBack: () => void }) {
  const [codes, setCodes] = useState<CodeRow[]>([])
  const [orgs, setOrgs] = useState<OrgRow[]>([])
  const [msg, setMsg] = useState('')
  const [busy, setBusy] = useState(false)
  const [count, setCount] = useState(10)
  const [days, setDays] = useState(90)
  const [note, setNote] = useState('')
  const [orgName, setOrgName] = useState('')
  const [orgSeats, setOrgSeats] = useState(20)

  const load = async () => {
    try {
      setCodes(await listCodes())
      setOrgs(await orgOverview())
    } catch (e) { setMsg((e as Error).message) }
  }
  useEffect(() => { void load() }, [])

  const erzeugen = async () => {
    setBusy(true); setMsg('')
    try {
      const neu = await createCodes({
        count: Number(count), kind: 'voucher', language: 'de',
        days: Number(days) || null, note: note || undefined,
      })
      setMsg(`${neu.length} Codes erzeugt.`)
      await load()
    } catch (e) { setMsg((e as Error).message) } finally { setBusy(false) }
  }

  return (
    <div className="container">
      <div className="topbar">
        <h1>Verwaltung</h1>
        <span className="spacer" />
        <button className="icon-btn" onClick={onBack} title="Zurück">←</button>
      </div>

      <div className="card">
        <h2 style={{ fontSize: 17 }}>Gutschein-Codes erzeugen</h2>
        <p className="subtle" style={{ fontSize: 14 }}>
          Ein Code = ein Platz, einmal einlösbar, läuft nach der Kurszeit automatisch ab.
        </p>
        <div style={{ display: 'flex', gap: 10, marginTop: 12, flexWrap: 'wrap' }}>
          <label style={{ flex: 1, minWidth: 90 }}>
            <span className="subtle" style={{ fontSize: 12 }}>Anzahl</span>
            <input className="answer-input" style={{ textAlign: 'left' }} type="number" min={1} max={500}
              value={count} onChange={e => setCount(Number(e.target.value))} />
          </label>
          <label style={{ flex: 1, minWidth: 90 }}>
            <span className="subtle" style={{ fontSize: 12 }}>Laufzeit (Tage)</span>
            <input className="answer-input" style={{ textAlign: 'left' }} type="number" min={1}
              value={days} onChange={e => setDays(Number(e.target.value))} />
          </label>
        </div>
        <div className="field" style={{ marginTop: 10 }}>
          <span className="subtle" style={{ fontSize: 12 }}>Notiz (z.B. Kurs Oktober 2026)</span>
          <input className="answer-input" style={{ textAlign: 'left' }}
            value={note} onChange={e => setNote(e.target.value)} placeholder="Kurs Oktober 2026" />
        </div>
        <button className="btn btn-primary btn-block" style={{ marginTop: 12 }}
          disabled={busy} onClick={erzeugen}>
          {busy ? 'Wird erzeugt …' : `${count} Codes erzeugen`}
        </button>
        {msg && <p className="subtle" style={{ marginTop: 8 }}>{msg}</p>}
      </div>

      <div className="card">
        <h2 style={{ fontSize: 17 }}>Codes ({codes.length})</h2>
        {codes.length === 0 && <p className="subtle">Noch keine Codes erzeugt.</p>}
        {codes.length > 0 && (
          <>
            <button className="btn btn-secondary btn-block" style={{ marginTop: 8 }}
              onClick={() => {
                const t = codesAsText(codes)
                navigator.clipboard?.writeText(t)
                setMsg('Alle Codes kopiert — jetzt in Excel oder Mail einfügen.')
              }}>
              Alle Codes kopieren
            </button>
            <div style={{ marginTop: 12, maxHeight: 320, overflow: 'auto', fontSize: 13 }}>
              {codes.map(c => (
                <div key={c.code} style={{ display: 'flex', gap: 8, alignItems: 'center', padding: '6px 0', borderBottom: '1px solid var(--border)' }}>
                  <code style={{ flex: 1 }}>{c.code}</code>
                  <span className="subtle" style={{ fontSize: 12 }}>
                    {c.used}/{c.seat_limit} · {c.valid_until ? new Date(c.valid_until).toLocaleDateString('de-CH') : '∞'}
                    {c.status !== 'active' ? ` · ${c.status}` : ''}
                  </span>
                  <button className="icon-btn" title="30 Tage verlängern"
                    onClick={async () => { await extendCode(c.code, 30); await load() }}>+30</button>
                  <button className="icon-btn" title={c.status === 'revoked' ? 'Entsperren' : 'Sperren'}
                    onClick={async () => { await setCodeStatus(c.code, c.status === 'revoked' ? 'active' : 'revoked'); await load() }}>
                    {c.status === 'revoked' ? '↺' : '⊘'}
                  </button>
                </div>
              ))}
            </div>
          </>
        )}
      </div>

      <div className="card">
        <h2 style={{ fontSize: 17 }}>Firmen &amp; Lehrpersonen</h2>
        <p className="subtle" style={{ fontSize: 14 }}>
          Kontingent statt Einzelcodes: N Sitze, ein Admin, Entzug möglich.
        </p>
        <div style={{ display: 'flex', gap: 10, marginTop: 12, flexWrap: 'wrap' }}>
          <label style={{ flex: 2, minWidth: 140 }}>
            <span className="subtle" style={{ fontSize: 12 }}>Name</span>
            <input className="answer-input" style={{ textAlign: 'left' }}
              value={orgName} onChange={e => setOrgName(e.target.value)} placeholder="Sprachschule X" />
          </label>
          <label style={{ flex: 1, minWidth: 80 }}>
            <span className="subtle" style={{ fontSize: 12 }}>Sitze</span>
            <input className="answer-input" style={{ textAlign: 'left' }} type="number" min={10}
              value={orgSeats} onChange={e => setOrgSeats(Number(e.target.value))} />
          </label>
        </div>
        <button className="btn btn-secondary btn-block" style={{ marginTop: 10 }}
          disabled={!orgName.trim()}
          onClick={async () => {
            try { await createOrg(orgName.trim(), Number(orgSeats), 5); setOrgName(''); await load() }
            catch (e) { setMsg((e as Error).message) }
          }}>
          Firma anlegen (CHF 5/Sitz)
        </button>
        <div style={{ marginTop: 12 }}>
          {orgs.map(o => (
            <div key={o.org_id} style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0', borderBottom: '1px solid var(--border)', fontSize: 14 }}>
              <span>{o.name}</span>
              <span className="subtle">{o.used}/{o.seats} belegt</span>
            </div>
          ))}
          {orgs.length === 0 && <p className="subtle">Noch keine Firmen.</p>}
        </div>
      </div>
    </div>
  )
}

function langName(code: string) {
  return LANGS.find(l => l.code === code)?.name ?? code
}

/** Queue: neue + fällige gemischt (Vorgabe 9 / 46). */
function buildQueue(settings: Settings, cards: Record<string, CardState>, daily: DailyCounter): QueueItem[] {
  const now = Date.now()
  const visible = ALL_WORDS.filter(e => isVisible(e, settings))
  // Selbstheilung (Renato 18.10.2026): Karten zu Einträgen, die es nicht mehr
  // gibt (z.B. nach einem Datenwechsel), dürfen neue Karten nicht blockieren.
  const knownEntries = new Set(visible.map(e => e.id))
  const due: QueueItem[] = []
  const fresh: QueueItem[] = []

  for (const e of visible) {
    const kinds: ('wort' | 'satz')[] =
      settings.cardTypes === 'wort' ? ['wort'] :
      settings.cardTypes === 'satz' ? ['satz'] : ['wort', 'satz']
    const dirs: ('rec' | 'prod')[] =
      settings.direction === 'rezeptiv' ? ['rec'] :
      settings.direction === 'produktiv' ? ['prod'] : ['rec', 'prod']

    for (const kind of kinds) for (const dir of dirs) {
      const id = cardId(e.id, dir, kind)
      const c = knownEntries.has(e.id) ? cards[id] : undefined
      if (c) {
        if (isDue(c, now)) due.push({ entry: e, card: c, dir, kind })
      } else if (dir === 'rec' && (kind === 'wort' || kind === 'satz')) {
        // Satzkarten (Vorgabe 37): bei "Beides" erst, wenn das Wort schon eine Karte hat;
        // bei "Nur Saetze" sofort - sonst bleibt die Warteschlange leer (Renato 01.12.2026).
        const hatWortkarte = Boolean(cards[cardId(e.id, 'rec', 'wort')] || cards[cardId(e.id, 'prod', 'wort')])
        if (kind === 'satz' && settings.cardTypes !== 'satz' && !hatWortkarte) continue
        fresh.push({ entry: e, card: makeCard(e.id, dir, kind), dir, kind })
      }
    }
  }

  const freshLeft = Math.max(0, settings.newPerDay - daily.newDone)
  const reviewLeft = Math.max(0, settings.reviewsPerDay - daily.reviewDone)
  const byRank = (a: QueueItem, b: QueueItem) => a.entry.rank - b.entry.rank

  // Selbstheilung: Wenn der Tagesstand (z.B. durch einen alten Fehler) über dem
  // Limit liegt, aber nichts mehr fällig ist, darf die App NICHT leer bleiben.
  // Dann gilt das Tageslimit als nicht erreicht (Renato 18.10.2026).
  const nothingDue = due.length === 0 && freshLeft === 0
  const healFresh = nothingDue ? settings.newPerDay : freshLeft

  if (settings.order === 'rank') {
    // Häufigkeit + Niveau-Leiter (Vorgabe Renato 18.10.2026):
    // Das häufigste Wort des aktuellen Niveaus zuerst. Ist es richtig, steigt das
    // Niveau (A1 -> A2 -> B1 ...); bei einem Fehler bleibt man auf dem Niveau und
    // bekommt das nächsthäufigste Wort desselben Niveaus.
    const byLevel = (a: QueueItem, b: QueueItem) =>
      levelIndex(a.entry.level) - levelIndex(b.entry.level) || a.entry.rank - b.entry.rank

    const lvlNow = settings.maxLevel ?? LEVELS[0]
    const pendingStatus = (item: QueueItem) => item.card.stage === 0

    const pass = (list: QueueItem[], limit: number) => {
      const sorted = [...list].sort(byLevel)
      const onLevel = sorted.filter(q => q.entry.level === lvlNow)
      const below = sorted.filter(q => levelIndex(q.entry.level) < levelIndex(lvlNow))
      const above = sorted.filter(q => levelIndex(q.entry.level) > levelIndex(lvlNow))
      // Erst das aktuelle Niveau, dann tiefere (Wiederholung), zuletzt höhere.
      return [...onLevel, ...below, ...above].slice(0, limit)
    }

    const newPick = pass(fresh.filter(pendingStatus), healFresh)
    const duePick = pass(due, reviewLeft)

    // Interleaving, wirksam statt nominal: neue und fällige Karten werden
    // gemischt UND derselbe Eintrag erscheint nicht zweimal direkt hintereinander.
    // Ebenso werden zwei Karten desselben Themas (erste Kategorie) nach
    // Möglichkeit getrennt — Blocklernen ist der schwächere Lernweg
    // (Rohrer & Taylor 2007; Cepeda et al. 2006).
    return interleave(newPick, duePick)
  }

  const newPick = shuffle(fresh).slice(0, healFresh)
  const duePick = shuffle(due).slice(0, reviewLeft)
  return interleave(newPick, duePick)
}

/**
 * Mischt zwei Kartenlisten so, dass
 *  * neue und fällige Karten abwechseln (proportional zur Menge),
 *  * nie zweimal derselbe Eintrag direkt hintereinander kommt,
 *  * zwei Karten desselben Themas möglichst nicht aufeinander folgen.
 * Wenn ein Kriterium nicht erfüllbar ist, gewinnt die Vollständigkeit:
 * keine Karte darf verloren gehen.
 */
function interleave(newPick: QueueItem[], duePick: QueueItem[]): QueueItem[] {
  const pool: QueueItem[] = []
  let i = 0, j = 0
  while (i < newPick.length || j < duePick.length) {
    const restNew = newPick.length - i
    const restDue = duePick.length - j
    const takeNew = restDue === 0 || (restNew > 0 && Math.random() < restNew / (restNew + restDue))
    if (takeNew) pool.push(newPick[i++])
    else pool.push(duePick[j++])
  }

  const out: QueueItem[] = []
  const rest = [...pool]
  while (rest.length) {
    const prev = out[out.length - 1]
    // bevorzugt: anderer Eintrag UND anderes Thema als die letzte Karte
    let idx = rest.findIndex(q =>
      (!prev || q.entry.id !== prev.entry.id) &&
      (!prev || q.entry.cats[0] !== prev.entry.cats[0]))
    if (idx < 0) idx = rest.findIndex(q => !prev || q.entry.id !== prev.entry.id)
    if (idx < 0) idx = 0
    out.push(rest.splice(idx, 1)[0])
  }
  return out
}

function shuffle<T>(a: T[]): T[] {
  const r = [...a]
  for (let i = r.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[r[i], r[j]] = [r[j], r[i]]
  }
  return r
}

/* ============================ Stats ============================ */


/* ======================= Prüfungsmodus =======================
   Renato 24.10.2026: fester Satz Karten ohne Hilfen. Keine Satzkarten,
   kein Vorlesen, keine Hinweise, keine Fehlerkartei — danach eine
   Auswertung, die zeigt, wo man steht. Die Karten selbst werden NICHT
   bewertet (kein SRS-Eingriff): Eine Prüfung soll den Stand messen,
   nicht das Lernintervall verändern. */
function Exam({ settings, onBack }: { settings: Settings; onBack: () => void }) {
  const e = (k: ExamKey) => examText(settings.native, k)
  const size = Math.max(5, Math.min(50, settings.examSize ?? 20))
  const levelNow = settings.maxLevel ?? 'A1'
  const [fragen, setFragen] = useState<{ entry: Entry; optionen: string[] }[]>([])
  const [pos, setPos] = useState(0)
  const [antworten, setAntworten] = useState<{ richtig: boolean; de: string }[]>([])
  const [gewaehlt, setGewaehlt] = useState<string | null>(null)
  const [fertig, setFertig] = useState(false)

  useEffect(() => {
    const pool = ALL_WORDS.filter(e => isVisible(e, settings) &&
      levelIndex(e.level) <= levelIndex(levelNow) && e.level === levelNow)
    const auswahl = shuffle([...(pool.length >= size ? pool : ALL_WORDS.filter(e => isVisible(e, settings)))]).slice(0, size)
    const gebaut = auswahl.map(e => {
      const richtig = e.tr[settings.native] || e.de
      const falsch: string[] = []
      for (let i = 0; i < 60 && falsch.length < 3; i++) {
        const k = auswahl[Math.floor(Math.random() * auswahl.length)]
        const w = k.tr[settings.native] || k.de
        if (w && w !== richtig && !falsch.includes(w)) falsch.push(w)
      }
      const optionen = shuffle([richtig, ...falsch])
      return { entry: e, optionen }
    })
    setFragen(gebaut)
  }, [])

  if (!fragen.length) return <div className="container"><div className="card">{e('noExamWords')}</div></div>

  if (fertig) {
    const richtig = antworten.filter(a => a.richtig).length
    const quote = Math.round((richtig / antworten.length) * 100)
    const falschListe = antworten.filter(a => !a.richtig)
    return (
      <div className="container">
        <div className="card">
          <h2>{e('examDone')}</h2>
          <div style={{ fontSize: 44, fontWeight: 700, margin: '10px 0' }}>{richtig} / {antworten.length}</div>
          <p className="subtle">Das sind {quote} Prozent richtig.</p>
          <p className="subtle" style={{ fontSize: 13 }}>
            {quote >= 90 ? 'Sehr sicher. Du kannst eine Stufe weitergehen.'
              : quote >= 70 ? 'Solide. Die Fehler liste ich unten auf.'
              : 'Noch nicht gefestigt — diese Wörter zuerst wiederholen.'}
          </p>
          {falschListe.length > 0 && (
            <>
              <div className="divider" />
              <h3 style={{ fontSize: 16, marginBottom: 8 }}>{e('examWrong')}</h3>
              <div style={{ display: 'grid', gap: 6 }}>
                {falschListe.map((a, i) => (
                  <div key={i} className="subtle" style={{ fontSize: 14 }}>✗ {a.de}</div>
                ))}
              </div>
            </>
          )}
          <button className="btn btn-primary btn-block" style={{ marginTop: 16 }} onClick={onBack}>Zurück</button>
        </div>
      </div>
    )
  }

  const f = fragen[pos]
  const weiter = (wahl: string) => {
    if (gewaehlt) return
    setGewaehlt(wahl)
    const richtig = wahl === (f.entry.tr[settings.native] || f.entry.de)
    const neu = [...antworten, { richtig, de: f.entry.de }]
    setAntworten(neu)
    setTimeout(() => {
      setGewaehlt(null)
      if (pos + 1 >= fragen.length) setFertig(true)
      else setPos(pos + 1)
    }, 450)
  }

  return (
    <div className="container">
      <div className="card">
        <div className="front-hint">Prüfung · Frage {pos + 1} von {fragen.length} · {f.entry.level}</div>
        <div className="front-word" style={{ marginTop: 12 }}>{f.entry.de}</div>
        <p className="subtle" style={{ marginTop: 6 }}>{e('whatMeans')}</p>
        <div style={{ display: 'grid', gap: 8, marginTop: 12 }}>
          {f.optionen.map(o => {
            const istRichtig = o === (f.entry.tr[settings.native] || f.entry.de)
            const stil = !gewaehlt ? 'btn-secondary' : istRichtig ? 'btn-primary' : gewaehlt === o ? 'btn-danger' : 'btn-secondary'
            return (
              <button key={o} className={`btn ${stil} btn-block`}
                style={{ opacity: gewaehlt && !istRichtig && gewaehlt !== o ? 0.45 : 1 }}
                onClick={() => weiter(o)}>{o}</button>
            )
          })}
        </div>
        <button className="btn btn-secondary btn-block" style={{ marginTop: 14, fontSize: 13 }} onClick={onBack}>
          Prüfung abbrechen
        </button>
      </div>
    </div>
  )
}

function Stats({ cards, settings, onBack }: {
  cards: Record<string, CardState>; settings: Settings; onBack: () => void
}) {
  const e = (k: ExamKey) => examText(settings.native, k)
  const all = Object.values(cards)
  const known = all.filter(c => c.interval >= 21).length
  const learning = all.filter(c => c.stage === 0 || c.interval < 21).length
  const visible = ALL_WORDS.filter(e => isVisible(e, settings))
  const now = Date.now()
  const dueToday = all.filter(c => c.due <= now + 86_400_000).length

  return (
    <div className="container">
      <div className="stat-grid">
        <div className="stat"><div className="n">{all.length}</div><div className="l">{e('cardsSeen')}</div></div>
        <div className="stat"><div className="n">{known}</div><div className="l">gefestigt</div></div>
        <div className="stat"><div className="n">{learning}</div><div className="l">im Aufbau</div></div>
        <div className="stat"><div className="n">{dueToday}</div><div className="l">fällig in 24 h</div></div>
      </div>

      <div className="card" style={{ marginTop: 16 }}>
        <h2 style={{ fontSize: 17 }}>{e('progressPerLevel')}</h2>
        {LEVELS.map(l => {
          const total = visible.filter(e => e.level === l).length
          const done = all.filter(c => BY_ID.get(c.entryId)?.level === l).length
          const pct = total ? Math.min(100, (done / total) * 100) : 0
          return (
            <div className="level-row" key={l}>
              <span className="lv">{l}</span>
              <div className="bar">
                <div className="progress-bar"><div style={{ width: `${pct}%` }} /></div>
              </div>
              <span className="subtle" style={{ fontSize: 13, minWidth: 68, textAlign: 'right' }}>
                {done}/{total}
              </span>
            </div>
          )
        })}
      </div>

      <button className="btn btn-secondary btn-block" style={{ marginTop: 16 }} onClick={onBack}>
        Zurück
      </button>
    </div>
  )
}

/* ============================ Settings ============================ */

/* ============================ Preise ============================ */

/** Preisseite: Free-Stufe, Pro-Abo pro Sprache, Berufsfeld-Pakete, B2B.
 *  Vorgaben N (64–74): kein Scheinkauf, keine Fake-Verknappung, A1+A2 bleiben gratis. */
function PricingView({ settings, user, onBack }: {
  settings: Settings; user: User | null; onBack: () => void
}) {
  const pr = (k: PriceKey) => priceText(settings.native, k)
  const [tab, setTab] = useState<'privat' | 'firma'>('privat')
  const [openPack, setOpenPack] = useState<string | null>(null)
  const [seats, setSeats] = useState(10)
  const tier = seats >= 200 ? COMPANY_TIERS[2] : seats >= 50 ? COMPANY_TIERS[1] : COMPANY_TIERS[0]
  const monthly = PRICES_DE[0].price
  const yearly = PRICES_DE[1].price
  const saved = yearlySaving(monthly, yearly)

  return (
    <div className="container">
      <div className="card">
        <h2>Preise</h2>
        <p className="subtle">
          A1 und A2 sind gratis — vollständig, mit allen Übungen. Bezahlt wird erst ab B1.
        </p>

        <div style={{ display: 'flex', gap: 8, marginTop: 14 }}>
          {(['privat', 'firma'] as const).map(t => (
            <button key={t} className={`btn ${tab === t ? 'btn-primary' : 'btn-ghost'}`}
              style={{ flex: 1, fontSize: 14 }} onClick={() => setTab(t)}>
              {t === 'privat' ? 'Für mich' : 'Für Betriebe'}
            </button>
          ))}
        </div>
      </div>

      {tab === 'privat' && (
        <>
          <div className="card">
            <h2 style={{ fontSize: 17 }}>{pr('free')}</h2>
            <p className="subtle" style={{ fontSize: 14 }}>{pr('freeHint')}</p>
            <ul style={{ marginTop: 12, paddingLeft: 20, lineHeight: 1.9 }}>
              {FREE_INCLUDES.map(x => <li key={x}>{x}</li>)}
            </ul>
            <p className="subtle" style={{ fontSize: 13, marginTop: 10 }}>
              Keine Werbung in der Lernkarte, keine künstliche Verknappung.
            </p>
          </div>

          <div className="card">
            <h2 style={{ fontSize: 17 }}>{pr('proTitle')}</h2>
            <p className="subtle" style={{ fontSize: 14 }}>
              Preis gilt pro Lernsprache. Jede weitere Sprache ist ein eigenes Abo.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 16 }}>
              {PRICES_DE.map(p => (
                <button key={p.id} className="btn btn-secondary btn-block"
                  style={{
                    display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                    padding: '14px 16px', textAlign: 'left',
                    border: p.highlight ? '1px solid var(--accent)' : '1px solid var(--border)',
                  }}
                  onClick={() => setOpenPack(p.id)}>
                  <span>
                    <strong>{p.title}</strong>
                    {p.note && <span className="subtle" style={{ display: 'block', fontSize: 13 }}>{p.note}</span>}
                  </span>
                  <span style={{ textAlign: 'right' }}>
                    <strong>{priceLabel(p.price)}</strong>
                    {p.perMonth && (
                      <span className="subtle" style={{ display: 'block', fontSize: 13 }}>
                        {formatCHF(p.perMonth)} / Monat
                      </span>
                    )}
                    {p.saving && (
                      <span style={{ display: 'block', fontSize: 12, color: 'var(--accent)' }}>{p.saving}</span>
                    )}
                  </span>
                </button>
              ))}
            </div>

            <p className="subtle" style={{ fontSize: 13, marginTop: 14 }}>
              Jahresabo gegenüber 12 Monatsraten: {formatCHF(saved)} günstiger.
            </p>

            <h3 style={{ fontSize: 15, marginTop: 22 }}>{pr('proIncludes')}</h3>
            <ul style={{ marginTop: 8, paddingLeft: 20, lineHeight: 1.9 }}>
              {PRO_INCLUDES.map(x => <li key={x}>{x}</li>)}
            </ul>
          </div>

          <div className="card">
            <h2 style={{ fontSize: 17 }}>{pr('fieldPacks')}</h2>
            <p className="subtle" style={{ fontSize: 14 }}>
              {priceLabel(PRICE_FIELD_PACK)} pro Sprache und Branche. Einzeln kaufbar, ohne Abo.
            </p>
            <div className="chips" style={{ marginTop: 14 }}>
              {FIELD_PACKS.map(f => (
                <button key={f.id} className="chip" style={{ background: 'var(--surface-2)' }}
                  onClick={() => setOpenPack(f.id)} title={f.note}>
                  {f.title}
                </button>
              ))}
            </div>
            {openPack && FIELD_PACKS.some(f => f.id === openPack) && (
              <p className="subtle" style={{ fontSize: 13, marginTop: 12 }}>
                {FIELD_PACKS.find(f => f.id === openPack)?.title}: {' '}
                {FIELD_PACKS.find(f => f.id === openPack)?.note} — {priceLabel(PRICE_FIELD_PACK)}
              </p>
            )}
          </div>

          <div className="card">
            <h2 style={{ fontSize: 17 }}>{pr('allLanguages')}</h2>
            <p className="subtle" style={{ fontSize: 14 }}>
              {PRICE_BUNDLE.title} für {priceLabel(PRICE_BUNDLE.price)} im Jahr — {PRICE_BUNDLE.note}.
            </p>
            <p className="subtle" style={{ fontSize: 14 }}>
              Lifetime alle Sprachen: {priceLabel(PRICE_LIFETIME_ALL)}.
            </p>
          </div>

          <div className="card">
            <h2 style={{ fontSize: 17 }}>{pr('pay')}</h2>
            <div className="chips" style={{ marginTop: 10 }}>
              {PAYMENT_METHODS.map(m => (
                <span key={m} className="chip" style={{ background: 'var(--surface-2)' }}>{m}</span>
              ))}
              <span className="chip" style={{ background: 'var(--surface-2)' }}>{pr('invoice')}</span>
            </div>
            <p className="subtle" style={{ fontSize: 13, marginTop: 14 }}>
              {openPack
                ? `Ausgewählt: ${openPack}. Die Zahlung ist noch nicht angeschlossen — deshalb ist hier nichts gesperrt.`
                : 'Die Zahlung wird gerade angeschlossen. Solange sie nicht funktioniert, bleibt alles nutzbar.'}
            </p>
            {!user && (
              <p className="subtle" style={{ fontSize: 13 }}>
                Für ein Abo brauchst du ein Konto — damit dein Kauf auf jedem Gerät gilt.
              </p>
            )}
          </div>
        </>
      )}

      {tab === 'firma' && (
        <>
          <div className="card">
            <h2 style={{ fontSize: 17 }}>{pr('company')}</h2>
            <p className="subtle" style={{ fontSize: 14 }}>
              Sitzlizenzen ab 10 Sitzen, Jahresrechnung. Gedacht für Integrationsbetriebe,
              Spitäler, Gastro-Ketten und Temporärfirmen.
            </p>
            <div style={{ marginTop: 18 }}>
              {COMPANY_TIERS.map(t => (
                <div key={t.seats} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid var(--border)' }}>
                  <span>{t.seats} Sitze</span>
                  <span className="subtle" style={{ fontSize: 14 }}>
                    {formatCHF(t.pricePerSeat)} / {t.note?.toLowerCase().includes('anfrage') ? 'Sitz' : 'Sitz'}
                  </span>
                </div>
              ))}
            </div>

            <div className="field">
              <label>Sitze</label>
              <input className="answer-input" type="number" min={10} value={seats}
                style={{ textAlign: 'left', fontSize: 16 }}
                onChange={e => setSeats(Math.max(10, Number(e.target.value) || 10))} />
            </div>
            <p className="subtle" style={{ fontSize: 14 }}>
              {seats} Sitze × {formatCHF(tier.pricePerSeat)} = <strong>{formatCHF(companyYearly(seats, tier.pricePerSeat))}</strong> pro Jahr.
            </p>
            <p className="subtle" style={{ fontSize: 13, marginTop: 6 }}>
              {tier.note}
            </p>
          </div>

          <div className="card">
            <h2 style={{ fontSize: 17 }}>Was Betriebe bekommen</h2>
            <ul style={{ marginTop: 10, paddingLeft: 20, lineHeight: 1.9 }}>
              <li>Alle Stufen inklusive, auch Berufsfeld-Pakete</li>
              <li>Verwaltung mehrerer Personen und Kontingente</li>
              <li>Fortschritt pro Person einsehbar</li>
              <li>Jahresrechnung, keine automatische Verlängerung</li>
            </ul>
            <p className="subtle" style={{ fontSize: 13, marginTop: 12 }}>
              Anfrage geht direkt an {settings.native === 'de' ? 'uns' : 'uns'} — wir melden uns mit einem Angebot.
            </p>
          </div>
        </>
      )}

      <button className="btn btn-secondary btn-block" style={{ marginTop: 16 }} onClick={onBack}>
        Zurück
      </button>
    </div>
  )
}

function SettingsView({ settings, patch, user, setUser, onBack }: {
  settings: Settings; patch: (p: Partial<Settings>) => void
  user: User | null; setUser: (u: User | null) => void; onBack: () => void
}) {
  const s = (k: Parameters<typeof setText>[1]) => setText(settings.native, k)
  const [advanced, setAdvanced] = useState(false)
  const [codeInput, setCodeInput] = useState('')
  const [codeMsg, setCodeMsg] = useState('')
  const [codeBusy, setCodeBusy] = useState(false)

  const toggleCat = (c: string) => {
    const has = settings.cats.includes(c as never)
    patch({ cats: has ? settings.cats.filter(x => x !== c) : [...settings.cats, c as never] })
  }
  const toggleRegion = (r: 'CH' | 'AT' | 'DE' | 'INT') => {
    const has = settings.regions.includes(r)
    patch({ regions: has ? settings.regions.filter(x => x !== r) : [...settings.regions, r] })
  }

  return (
    <div className="container">
      <div className="card">
        <h2>{s('settingsTitle')}</h2>

        <div className="field">
          <label>{s('nativeLang')}</label>
          <select className="select" value={settings.native} onChange={e => patch({ native: e.target.value })}>
            {LANGS.map(l => <option key={l.code} value={l.code}>{l.name}</option>)}
          </select>
        </div>

        <div className="field">
          <label>{s('explainIn')}</label>
          <select className="select" value={(settings as any).explainLang ?? (settings as any).explain ?? 'auto'}
            onChange={e => patch({ explainLang: e.target.value } as any)}>
            <option value="auto">{s('autoNative')}</option>
            {LANGS.map(l => <option key={l.code} value={l.code}>{l.name}</option>)}
            <option value="de">{s('german')}</option>
          </select>
          <p className="subtle" style={{ fontSize: 12, marginTop: 6 }}>
            Sprache der kurzen Bedeutungserklärung unter der Lösung.
          </p>
        </div>

        <div className="field">
          <label>{s('grading')}</label>
          <div className="chips">
            <button className={`chip ${settings.evalMode === 'einfach' ? 'on' : 'off'}`}
              onClick={() => patch({ evalMode: 'einfach' })}>{s('simpleGrade')}</button>
            <button className={`chip ${settings.evalMode === 'erweitert' ? 'on' : 'off'}`}
              onClick={() => patch({ evalMode: 'erweitert' })}>{s('advancedGrade')}</button>
          </div>
        </div>

        <div className="field">
          <label>{s('cardType')}</label>
          <div className="chips">
            <button className={`chip ${settings.cardTypes === 'wort' ? 'on' : 'off'}`}
              onClick={() => patch({ cardTypes: 'wort' })}>{s('onlyWords')}</button>
            <button className={`chip ${settings.cardTypes === 'satz' ? 'on' : 'off'}`}
              onClick={() => patch({ cardTypes: 'satz' })}>{s('onlySentences')}</button>
            <button className={`chip ${settings.cardTypes === 'beides' ? 'on' : 'off'}`}
              onClick={() => patch({ cardTypes: 'beides' })}>{s('both')}</button>
          </div>
        </div>

        <div className="field">
          <label>{s('direction')}</label>
          <div className="chips">
            <button className={`chip ${settings.direction === 'rezeptiv' ? 'on' : 'off'}`}
              onClick={() => patch({ direction: 'rezeptiv' })}>{s('onlyUnderstand')}</button>
            <button className={`chip ${settings.direction === 'beides' ? 'on' : 'off'}`}
              onClick={() => patch({ direction: 'beides' })}>{s('understandSpeak')}</button>
            <button className={`chip ${settings.direction === 'produktiv' ? 'on' : 'off'}`}
              onClick={() => patch({ direction: 'produktiv' })}>{s('onlySpeak')}</button>
          </div>
        </div>

        <div className="field">
          <label>{s('order')}</label>
          <div className="chips">
            <button className={`chip ${settings.order === 'rank' ? 'on' : 'off'}`}
              onClick={() => patch({ order: 'rank' })}>{s('byFrequency')}</button>
            <button className={`chip ${settings.order === 'random' ? 'on' : 'off'}`}
              onClick={() => patch({ order: 'random' })}>{s('mixed')}</button>
          </div>
          <p className="subtle" style={{ fontSize: 13, marginTop: 6 }}>
            Häufigkeit: die häufigsten Wörter zuerst. Gemischt: zufällig aus deiner Auswahl.
          </p>
        </div>

        <h3>{s('lifeAreas')}</h3>
        <p className="subtle" style={{ fontSize: 13, marginBottom: 10 }}>
          {lifeAreasHint(settings.native)}
        </p>
        <div className="chips">
          {Object.entries(CAT_LABELS).map(([k, v]) => (
            <button key={k} className={`chip ${settings.cats.includes(k as never) ? 'on' : 'off'}`}
              onClick={() => toggleCat(k)}>{catLabel(settings.native, k)}</button>
          ))}
        </div>

        <h3>{s('region')}</h3>
        <div className="chips">
          {(['CH', 'AT', 'DE', 'INT'] as const).map(r => (
            <button key={r} className={`chip ${settings.regions.includes(r) ? 'on' : 'off'}`}
              onClick={() => toggleRegion(r)}>
              {r === 'INT' ? 'International' : r}
            </button>
          ))}
        </div>

        <h3>{s('everydayLanguage')}</h3>
        <div className="switch-row">
          <div>
            <div className="label">{s('slang')}</div>
            <div className="desc">{s('slangHint')}</div>
          </div>
          <button className={`switch ${settings.slang ? 'on' : ''}`} onClick={() => patch({ slang: !settings.slang })} />
        </div>
        <div className="switch-row">
          <div>
            <div className="label">{s('vulgar')}</div>
            <div className="desc">{s('vulgarHint')}</div>
          </div>
          <button className={`switch ${settings.vulgar ? 'on' : ''}`} onClick={() => patch({ vulgar: !settings.vulgar })} />
        </div>

        <h3>{s('operation')}</h3>
        <div className="switch-row">
          <div>
            <div className="label">{s('textInput')}</div>
            <div className="desc">{s('textInputHint')}</div>
          </div>
          <button className={`switch ${settings.textInput ? 'on' : ''}`} onClick={() => patch({ textInput: !settings.textInput })} />
        </div>
        <div className="switch-row">
          <div>
            <div className="label">{s('readAloud')}</div>
            <div className="desc">{s('readAloudHint')}</div>
          </div>
          <button className={`switch ${settings.audio ? 'on' : ''}`} onClick={() => patch({ audio: !settings.audio })} />
        </div>
        {settings.audio && (
          <div className="field">
            <label>{s('autoRead')}</label>
            <div className="chips">
              <button className={`chip ${settings.audioMode === 'manual' ? 'on' : 'off'}`}
                onClick={() => patch({ audioMode: 'manual' })}>{s('onlyButton')}</button>
              <button className={`chip ${settings.audioMode === 'afterInput' ? 'on' : 'off'}`}
                onClick={() => patch({ audioMode: 'afterInput' })}>{s('afterInput')}</button>
              <button className={`chip ${settings.audioMode === 'afterReveal' ? 'on' : 'off'}`}
                onClick={() => patch({ audioMode: 'afterReveal' })}>{s('afterSolution')}</button>
            </div>
            <p className="subtle" style={{ fontSize: 13, marginTop: 6 }}>
              Standard: nur auf Knopf — so bleibt die aktive Erinnerung erhalten.
            </p>
          </div>
        )}
        <div className="switch-row">
          <div>
            <div className="label">{s('timer')}</div>
            <div className="desc">{s('timerHint')}</div>
          </div>
          <button className={`switch ${settings.timer ? 'on' : ''}`} onClick={() => patch({ timer: !settings.timer })} />
        </div>
        <div className="switch-row">
          <div>
            <div className="label">{s('darkTheme')}</div>
            <div className="desc">{s('darkHint')}</div>
          </div>
          <button className={`switch ${settings.theme === 'dark' ? 'on' : ''}`}
            onClick={() => patch({ theme: settings.theme === 'dark' ? 'light' : 'dark' })} />
        </div>

        <button className="btn btn-ghost btn-block" style={{ marginTop: 20 }}
          onClick={() => setAdvanced(a => !a)}>
          {advanced ? 'Erweiterte Einstellungen ausblenden' : 'Erweiterte Einstellungen'}
        </button>

        {advanced && (
          <div style={{ marginTop: 12 }}>
            <div className="switch-row">
              <div>
                <div className="label">{s('newPerDay')}</div>
                <div className="desc">Standard 10 — kleine tägliche Mengen schlagen grosse Blöcke</div>
              </div>
              <input className="answer-input" style={{ width: 90, textAlign: 'center', fontSize: 16 }}
                type="number" min={1} max={50} value={settings.newPerDay}
                onChange={e => patch({ newPerDay: Math.max(1, Math.min(50, +e.target.value || 10)) })} />
            </div>
            <div className="switch-row">
              <div>
                <div className="label">{s('reviewsPerDay')}</div>
                <div className="desc">{s('reviewsHint')}</div>
              </div>
              <input className="answer-input" style={{ width: 90, textAlign: 'center', fontSize: 16 }}
                type="number" min={10} max={500} value={settings.reviewsPerDay}
                onChange={e => patch({ reviewsPerDay: Math.max(10, Math.min(500, +e.target.value || 120)) })} />
            </div>
          </div>
        )}
      </div>

      <FeedbackCard settings={settings} current={null} />

      <div className="card">
        <h2 style={{ fontSize: 17 }}>{s('redeemCode')}</h2>
        <p className="subtle" style={{ fontSize: 14 }}>
          Kursgutschein oder Firmenplatz — der Code läuft nach der Kurszeit automatisch ab.
        </p>
        <div className="field" style={{ marginTop: 10 }}>
          <input className="answer-input" style={{ textAlign: 'left', fontSize: 16, textTransform: 'uppercase' }}
            value={codeInput} onChange={e => setCodeInput(e.target.value)}
            placeholder="CODE-EINGEBEN" autoCapitalize="characters" />
        </div>
        <button className="btn btn-secondary btn-block" disabled={codeInput.trim().length < 4 || codeBusy}
          onClick={async () => {
            setCodeBusy(true); setCodeMsg('')
            try {
              const txt = codeInput.trim()
              // 1) Signierter Code (offline geprueft, kein Backend noetig)
              const local = await verifyCode(txt)
              if (local) {
                localStorage.setItem('ws_entitlement', JSON.stringify(local))
                patch({ maxLevel: 'C2' })
                setCodeMsg(`Code eingelöst — Zugang bis ${new Date(local.exp).toLocaleDateString('de-CH')}.`)
                setCodeInput('')
                setCodeBusy(false)
                return
              }
              // 2) Sonst Server-Code (Supabase), falls konfiguriert
              const r = await redeemCode(txt)
              setCodeMsg(r.ok
                ? `Code eingelöst — Zugang bis ${r.validUntil ? new Date(r.validUntil).toLocaleDateString('de-CH') : 'unbegrenzt'}.`
                : errorText(r.error ?? 'network'))
              if (r.ok) setCodeInput('')
            } finally { setCodeBusy(false) }
          }}>
          {codeBusy ? 'Wird geprüft …' : 'Code einlösen'}
        </button>
        {codeMsg && <p className="subtle" style={{ marginTop: 8 }}>{codeMsg}</p>}
      </div>

      <div className="card">
        <h2 style={{ fontSize: 17 }}>{s('accountBackup')}</h2>
        {user ? (
          <p className="subtle">Angemeldet als {user.email}</p>
        ) : (
          <p className="subtle">Nicht angemeldet — Fortschritt bleibt in diesem Browser.</p>
        )}
        <button className="btn btn-secondary btn-block" style={{ marginTop: 12 }}
          onClick={() => {
            const blob = new Blob([exportAll()], { type: 'application/json' })
            const a = document.createElement('a')
            a.href = URL.createObjectURL(blob)
            a.download = `wortschatz-backup-${todayKey()}.json`
            a.click()
          }}>
          Fortschritt exportieren
        </button>
      </div>

      <button className="btn btn-primary btn-block" style={{ margin: '16px 0' }} onClick={onBack}>
        Fertig
      </button>
    </div>
  )
}

/** Feedback: Fehler an einer Karte melden oder Verbesserung vorschlagen. */
export function FeedbackCard({ settings, current }: { settings: Settings; current: Entry | null }) {
  const fb = (k: FbKey) => fbText(settings.native, k)
  const [kind, setKind] = useState<'card-error' | 'typo' | 'suggestion' | 'other'>(
    current ? 'card-error' : 'suggestion',
  )
  const [msg, setMsg] = useState('')
  const [sent, setSent] = useState('')
  const [busy, setBusy] = useState(false)

  const send = async () => {
    const text = msg.trim()
    if (text.length < 3) { setSent(fb('tooShort')); return }
    setBusy(true)
    const r = await submitFeedback({
      kind,
      entryId: current?.id,
      de: current?.de,
      message: text,
      lang: (settings as unknown as { mother?: string }).mother ?? 'de',
    })
    setBusy(false)
    setMsg('')
    setSent(
      r.ok
        ? 'Danke — gespeichert und übermittelt. Wird geprüft und automatisch korrigiert, wenn es ein Fehler ist.'
        : 'Danke — gespeichert. Wird beim nächsten Verbinden übermittelt.',
    )
  }

  const pending = loadFeedback().filter(i => i.status === 'offen').length

  return (
    <div className="card">
      <h2 style={{ fontSize: 17 }}>{fb('title')}</h2>
      <p className="subtle" style={{ marginBottom: 10 }}>
        {current ? `Aktuelle Karte: «${current.de}»` : fb('general')}
      </p>
      <select className="answer-input" style={{ fontSize: 15, marginBottom: 10 }}
        value={kind} onChange={e => setKind(e.target.value as typeof kind)}>
        <option value="card-error">Fehler an dieser Karte</option>
        <option value="typo">Schreibfehler / Tippfehler</option>
        <option value="suggestion">Verbesserungsvorschlag</option>
        <option value="other">Sonstiges</option>
      </select>
      <textarea className="answer-input" style={{ fontSize: 15, minHeight: 80, textAlign: 'left' }}
        placeholder="Was stimmt nicht, was sollte besser sein?"
        value={msg} onChange={e => setMsg(e.target.value)} />
      <button className="btn btn-secondary btn-block" style={{ marginTop: 10 }}
        onClick={send} disabled={busy}>
        {busy ? 'Wird gesendet …' : 'Senden'}
      </button>
      {sent && <p className="subtle" style={{ marginTop: 8 }}>{sent}</p>}
      {pending > 0 && (
        <button className="btn btn-secondary btn-block" style={{ marginTop: 8 }}
          onClick={() => { navigator.clipboard?.writeText(feedbackAsText()) }}>
          {pending} offene Meldung(en) kopieren
        </button>
      )}
    </div>
  )
}
