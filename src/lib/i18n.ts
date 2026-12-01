import { useMemo } from 'react'

/* Oberflaechen-Sprache: folgt der gewaehlten Muttersprache (Renato 01.12.2026).
   Inhalte (Woerter) kommen aus den Daten, die Bedienung hier. */

export type UiKey =
  | 'showAnswer' | 'check' | 'wrong' | 'right' | 'again' | 'hard' | 'good' | 'easy'
  | 'speak' | 'listen' | 'whichFits' | 'typeSentence' | 'typeAnswer' | 'yourInput' | 'solution'
  | 'exit' | 'back' | 'noCards' | 'loadError' | 'verdictOk' | 'verdictNo'
  | 'progress' | 'settings' | 'exam' | 'home' | 'prices' | 'admin'

type Dict = Record<UiKey, string>

const de: Dict = {
  showAnswer: 'Antwort zeigen', check: 'Prüfen', wrong: 'Falsch', right: 'Richtig',
  again: 'Nochmal', hard: 'Schwer', good: 'Gut', easy: 'Einfach',
  speak: 'Sprechen statt tippen', listen: 'Aufnahme läuft — stopp',
  whichFits: 'Welches Wort passt in die Lücke?', typeSentence: 'Satz auf Deutsch tippen …',
  typeAnswer: 'Antwort tippen …', yourInput: 'Deine Eingabe', solution: 'Lösung',
  exit: 'Beenden', back: 'Zurück', noCards: 'Gerade keine Karte 🎉',
  loadError: 'Karte konnte nicht geladen werden', verdictOk: '✓ Richtig',
  verdictNo: '✗ Leider falsch — richtig ist', progress: 'Fortschritt',
  settings: 'Einstellungen', exam: 'Prüfung', home: 'Start', prices: 'Preise', admin: 'Verwaltung',
}

const en: Dict = {
  showAnswer: 'Show answer', check: 'Check', wrong: 'Wrong', right: 'Right',
  again: 'Again', hard: 'Hard', good: 'Good', easy: 'Easy',
  speak: 'Speak instead of typing', listen: 'Recording — stop',
  whichFits: 'Which word fits the gap?', typeSentence: 'Type the sentence in German …',
  typeAnswer: 'Type the answer …', yourInput: 'Your input', solution: 'Solution',
  exit: 'Exit', back: 'Back', noCards: 'No card right now 🎉',
  loadError: 'Card could not be loaded', verdictOk: '✓ Correct',
  verdictNo: '✗ Wrong — the answer is', progress: 'Progress',
  settings: 'Settings', exam: 'Test', home: 'Home', prices: 'Prices', admin: 'Admin',
}

const es: Dict = {
  showAnswer: 'Mostrar respuesta', check: 'Comprobar', wrong: 'Mal', right: 'Bien',
  again: 'Otra vez', hard: 'Difícil', good: 'Bien', easy: 'Fácil',
  speak: 'Hablar en vez de escribir', listen: 'Grabando — parar',
  whichFits: '¿Qué palabra encaja en el hueco?', typeSentence: 'Escribe la frase en alemán …',
  typeAnswer: 'Escribe la respuesta …', yourInput: 'Tu respuesta', solution: 'Solución',
  exit: 'Salir', back: 'Volver', noCards: 'Ahora no hay tarjeta 🎉',
  loadError: 'No se pudo cargar la tarjeta', verdictOk: '✓ Correcto',
  verdictNo: '✗ Incorrecto — la respuesta es', progress: 'Progreso',
  settings: 'Ajustes', exam: 'Examen', home: 'Inicio', prices: 'Precios', admin: 'Administración',
}

const fr: Dict = {
  showAnswer: 'Voir la réponse', check: 'Vérifier', wrong: 'Faux', right: 'Juste',
  again: 'Encore', hard: 'Difficile', good: 'Bien', easy: 'Facile',
  speak: 'Parler au lieu d\'écrire', listen: 'Enregistrement — arrêter',
  whichFits: 'Quel mot convient à la lacune ?', typeSentence: 'Écris la phrase en allemand …',
  typeAnswer: 'Écris la réponse …', yourInput: 'Ta réponse', solution: 'Solution',
  exit: 'Quitter', back: 'Retour', noCards: 'Aucune carte pour l\'instant 🎉',
  loadError: 'Impossible de charger la carte', verdictOk: '✓ Correct',
  verdictNo: '✗ Faux — la réponse est', progress: 'Progression',
  settings: 'Réglages', exam: 'Test', home: 'Accueil', prices: 'Prix', admin: 'Gestion',
}

const it: Dict = {
  showAnswer: 'Mostra risposta', check: 'Controlla', wrong: 'Sbagliato', right: 'Giusto',
  again: 'Di nuovo', hard: 'Difficile', good: 'Bene', easy: 'Facile',
  speak: 'Parla invece di scrivere', listen: 'Registrazione — stop',
  whichFits: 'Quale parola entra nel vuoto?', typeSentence: 'Scrivi la frase in tedesco …',
  typeAnswer: 'Scrivi la risposta …', yourInput: 'La tua risposta', solution: 'Soluzione',
  exit: 'Esci', back: 'Indietro', noCards: 'Nessuna carta adesso 🎉',
  loadError: 'Impossibile caricare la carta', verdictOk: '✓ Giusto',
  verdictNo: '✗ Sbagliato — la risposta è', progress: 'Progressi',
  settings: 'Impostazioni', exam: 'Esame', home: 'Home', prices: 'Prezzi', admin: 'Gestione',
}

const pt: Dict = {
  showAnswer: 'Mostrar resposta', check: 'Verificar', wrong: 'Errado', right: 'Certo',
  again: 'Outra vez', hard: 'Difícil', good: 'Bom', easy: 'Fácil',
  speak: 'Falar em vez de escrever', listen: 'A gravar — parar',
  whichFits: 'Que palavra encaixa na lacuna?', typeSentence: 'Escreve a frase em alemão …',
  typeAnswer: 'Escreve a resposta …', yourInput: 'A tua resposta', solution: 'Solução',
  exit: 'Sair', back: 'Voltar', noCards: 'Sem cartão por agora 🎉',
  loadError: 'Não foi possível carregar o cartão', verdictOk: '✓ Correto',
  verdictNo: '✗ Errado — a resposta é', progress: 'Progresso',
  settings: 'Definições', exam: 'Teste', home: 'Início', prices: 'Preços', admin: 'Gestão',
}

const tr: Dict = {
  showAnswer: 'Cevabı göster', check: 'Kontrol et', wrong: 'Yanlış', right: 'Doğru',
  again: 'Tekrar', hard: 'Zor', good: 'İyi', easy: 'Kolay',
  speak: 'Yazmak yerine konuş', listen: 'Kayıt — durdur',
  whichFits: 'Boşluğa hangi kelime uyar?', typeSentence: 'Cümleyi Almanca yaz …',
  typeAnswer: 'Cevabı yaz …', yourInput: 'Cevabın', solution: 'Çözüm',
  exit: 'Çık', back: 'Geri', noCards: 'Şu an kart yok 🎉',
  loadError: 'Kart yüklenemedi', verdictOk: '✓ Doğru',
  verdictNo: '✗ Yanlış — doğrusu', progress: 'İlerleme',
  settings: 'Ayarlar', exam: 'Sınav', home: 'Başlangıç', prices: 'Fiyatlar', admin: 'Yönetim',
}

const ar: Dict = {
  showAnswer: 'إظهار الإجابة', check: 'تحقق', wrong: 'خطأ', right: 'صحيح',
  again: 'مرة أخرى', hard: 'صعب', good: 'جيد', easy: 'سهل',
  speak: 'تحدث بدل الكتابة', listen: 'جارٍ التسجيل — إيقاف',
  whichFits: 'أي كلمة تناسب الفراغ؟', typeSentence: 'اكتب الجملة بالألمانية …',
  typeAnswer: 'اكتب الإجابة …', yourInput: 'إجابتك', solution: 'الحل',
  exit: 'خروج', back: 'رجوع', noCards: 'لا توجد بطاقة الآن 🎉',
  loadError: 'تعذر تحميل البطاقة', verdictOk: '✓ صحيح',
  verdictNo: '✗ خطأ — الصحيح هو', progress: 'التقدم',
  settings: 'الإعدادات', exam: 'اختبار', home: 'البداية', prices: 'الأسعار', admin: 'الإدارة',
}

const ru: Dict = {
  showAnswer: 'Показать ответ', check: 'Проверить', wrong: 'Неверно', right: 'Верно',
  again: 'Ещё раз', hard: 'Трудно', good: 'Хорошо', easy: 'Легко',
  speak: 'Говорить вместо ввода', listen: 'Запись — стоп',
  whichFits: 'Какое слово подходит в пропуск?', typeSentence: 'Напиши предложение по-немецки …',
  typeAnswer: 'Введи ответ …', yourInput: 'Твой ответ', solution: 'Решение',
  exit: 'Выйти', back: 'Назад', noCards: 'Сейчас нет карточек 🎉',
  loadError: 'Не удалось загрузить карточку', verdictOk: '✓ Верно',
  verdictNo: '✗ Неверно — правильный ответ', progress: 'Прогресс',
  settings: 'Настройки', exam: 'Экзамен', home: 'Главная', prices: 'Цены', admin: 'Управление',
}

const pl: Dict = {
  showAnswer: 'Pokaż odpowiedź', check: 'Sprawdź', wrong: 'Źle', right: 'Dobrze',
  again: 'Jeszcze raz', hard: 'Trudne', good: 'Dobrze', easy: 'Łatwe',
  speak: 'Mów zamiast pisać', listen: 'Nagrywanie — stop',
  whichFits: 'Które słowo pasuje w lukę?', typeSentence: 'Napisz zdanie po niemiecku …',
  typeAnswer: 'Napisz odpowiedź …', yourInput: 'Twoja odpowiedź', solution: 'Rozwiązanie',
  exit: 'Wyjdź', back: 'Wstecz', noCards: 'Brak karty 🎉',
  loadError: 'Nie udało się wczytać karty', verdictOk: '✓ Dobrze',
  verdictNo: '✗ Źle — poprawna odpowiedź to', progress: 'Postęp',
  settings: 'Ustawienia', exam: 'Test', home: 'Start', prices: 'Ceny', admin: 'Zarządzanie',
}

const uk: Dict = {
  showAnswer: 'Показати відповідь', check: 'Перевірити', wrong: 'Неправильно', right: 'Правильно',
  again: 'Ще раз', hard: 'Складно', good: 'Добре', easy: 'Легко',
  speak: 'Говорити замість введення', listen: 'Запис — стоп',
  whichFits: 'Яке слово підходить у пропуск?', typeSentence: 'Напиши речення німецькою …',
  typeAnswer: 'Введи відповідь …', yourInput: 'Твоя відповідь', solution: 'Рішення',
  exit: 'Вийти', back: 'Назад', noCards: 'Зараз немає карток 🎉',
  loadError: 'Не вдалося завантажити картку', verdictOk: '✓ Правильно',
  verdictNo: '✗ Неправильно — правильна відповідь', progress: 'Прогрес',
  settings: 'Налаштування', exam: 'Іспит', home: 'Головна', prices: 'Ціни', admin: 'Керування',
}

export const UI: Record<string, Dict> = { de, en, es, fr, it, pt, tr, ar, ru, pl, uk }

export function uiDict(lang: string): Dict {
  return UI[lang] || en
}

export function useT(lang: string) {
  return useMemo(() => {
    const d = uiDict(lang)
    return (k: UiKey) => d[k] || de[k]
  }, [lang])
}

/* --- Einstellungen & Verwaltung (Renato 01.12.2026) ------------------------
   Einmal-Konfiguration: hier reichen DE/EN/ES vollstaendig, alle anderen
   Sprachen fallen bewusst auf Englisch zurueck (besser als Deutsch). */
export type SetKey =
  | 'settingsTitle' | 'nativeLang' | 'explainIn' | 'autoNative' | 'german'
  | 'grading' | 'simpleGrade' | 'advancedGrade' | 'cardType' | 'onlyWords' | 'onlySentences' | 'both'
  | 'direction' | 'onlyUnderstand' | 'understandSpeak' | 'onlySpeak' | 'order' | 'byFrequency' | 'mixed'
  | 'lifeAreas' | 'region' | 'everydayLanguage' | 'slang' | 'slangHint' | 'vulgar' | 'vulgarHint'
  | 'operation' | 'textInput' | 'textInputHint' | 'readAloud' | 'readAloudHint' | 'autoRead'
  | 'onlyButton' | 'afterInput' | 'afterSolution' | 'timer' | 'timerHint' | 'darkTheme' | 'darkHint'
  | 'newPerDay' | 'reviewsPerDay' | 'reviewsHint' | 'redeemCode' | 'accountBackup' | 'feedbackReport' | 'save'

const setDe: Record<SetKey, string> = {
  settingsTitle: 'Einstellungen', nativeLang: 'Muttersprache', explainIn: 'Erklärungen in',
  autoNative: 'Automatisch (Muttersprache)', german: 'Deutsch',
  grading: 'Bewertung', simpleGrade: 'Einfach (Richtig/Falsch)', advancedGrade: 'Erweitert (4 Stufen)',
  cardType: 'Kartentyp', onlyWords: 'Nur Wörter', onlySentences: 'Nur Sätze', both: 'Beides',
  direction: 'Lernrichtung', onlyUnderstand: 'Nur verstehen', understandSpeak: 'Verstehen + sprechen', onlySpeak: 'Nur sprechen',
  order: 'Reihenfolge', byFrequency: 'Nach Häufigkeit', mixed: 'Gemischt',
  lifeAreas: 'Lebensbereiche', region: 'Region', everydayLanguage: 'Sprache im Alltag',
  slang: 'Slang', slangHint: 'Umgangssprache aus CH, AT und DE',
  vulgar: 'Vulgäre Ausdrücke', vulgarHint: 'Standardmässig ausgeschaltet',
  operation: 'Bedienung', textInput: 'Texteingabe', textInputHint: 'Antwort tippen — Hinweis, Bewertung bleibt bei dir',
  readAloud: 'Vorlesen', readAloudHint: 'Sprachausgabe einschalten (Knopf ▶ auf jeder Karte)',
  autoRead: 'Wann automatisch vorlesen?', onlyButton: 'Nur auf Knopf', afterInput: 'Nach Eingabe', afterSolution: 'Nach Lösung',
  timer: 'Timer', timerHint: 'Zeit pro Karte anzeigen', darkTheme: 'Dunkles Design', darkHint: 'Hell oder dunkel',
  newPerDay: 'Neue Karten pro Tag', reviewsPerDay: 'Wiederholungen pro Tag', reviewsHint: 'Standard 120 — verhindert Rückstau',
  redeemCode: 'Code einlösen', accountBackup: 'Konto & Backup', feedbackReport: 'Feedback & Fehler melden', save: 'Speichern',
}

const setEn: Record<SetKey, string> = {
  settingsTitle: 'Settings', nativeLang: 'Native language', explainIn: 'Explanations in',
  autoNative: 'Automatic (native language)', german: 'German',
  grading: 'Grading', simpleGrade: 'Simple (right/wrong)', advancedGrade: 'Advanced (4 levels)',
  cardType: 'Card type', onlyWords: 'Words only', onlySentences: 'Sentences only', both: 'Both',
  direction: 'Learning direction', onlyUnderstand: 'Understand only', understandSpeak: 'Understand + speak', onlySpeak: 'Speak only',
  order: 'Order', byFrequency: 'By frequency', mixed: 'Mixed',
  lifeAreas: 'Life areas', region: 'Region', everydayLanguage: 'Everyday language',
  slang: 'Slang', slangHint: 'Colloquial German from CH, AT and DE',
  vulgar: 'Vulgar expressions', vulgarHint: 'Off by default',
  operation: 'Controls', textInput: 'Typing', textInputHint: 'Type the answer — hint only, you grade',
  readAloud: 'Read aloud', readAloudHint: 'Enable speech output (▶ button on each card)',
  autoRead: 'When to read automatically?', onlyButton: 'Button only', afterInput: 'After input', afterSolution: 'After solution',
  timer: 'Timer', timerHint: 'Show time per card', darkTheme: 'Dark design', darkHint: 'Light or dark',
  newPerDay: 'New cards per day', reviewsPerDay: 'Reviews per day', reviewsHint: 'Default 120 — prevents backlog',
  redeemCode: 'Redeem code', accountBackup: 'Account & backup', feedbackReport: 'Feedback & report errors', save: 'Save',
}

const setEs: Record<SetKey, string> = {
  settingsTitle: 'Ajustes', nativeLang: 'Lengua materna', explainIn: 'Explicaciones en',
  autoNative: 'Automático (lengua materna)', german: 'Alemán',
  grading: 'Evaluación', simpleGrade: 'Simple (bien/mal)', advancedGrade: 'Avanzada (4 niveles)',
  cardType: 'Tipo de tarjeta', onlyWords: 'Solo palabras', onlySentences: 'Solo frases', both: 'Ambos',
  direction: 'Dirección de aprendizaje', onlyUnderstand: 'Solo entender', understandSpeak: 'Entender + hablar', onlySpeak: 'Solo hablar',
  order: 'Orden', byFrequency: 'Por frecuencia', mixed: 'Mezclado',
  lifeAreas: 'Áreas de la vida', region: 'Región', everydayLanguage: 'Lengua cotidiana',
  slang: 'Jerga', slangHint: 'Lengua coloquial de CH, AT y DE',
  vulgar: 'Expresiones vulgares', vulgarHint: 'Desactivadas por defecto',
  operation: 'Controles', textInput: 'Escritura', textInputHint: 'Escribe la respuesta — solo pista, tú evalúas',
  readAloud: 'Leer en voz alta', readAloudHint: 'Activar voz (botón ▶ en cada tarjeta)',
  autoRead: '¿Cuándo leer automáticamente?', onlyButton: 'Solo con botón', afterInput: 'Tras escribir', afterSolution: 'Tras la solución',
  timer: 'Cronómetro', timerHint: 'Mostrar tiempo por tarjeta', darkTheme: 'Diseño oscuro', darkHint: 'Claro u oscuro',
  newPerDay: 'Tarjetas nuevas al día', reviewsPerDay: 'Repasos al día', reviewsHint: 'Estándar 120 — evita atrasos',
  redeemCode: 'Canjear código', accountBackup: 'Cuenta y copia', feedbackReport: 'Comentarios e informar errores', save: 'Guardar',
}

const SETTINGS_I18N: Record<string, Record<SetKey, string>> = {
  de: setDe, en: setEn, es: setEs,
}

export function setText(lang: string, k: SetKey): string {
  const d = SETTINGS_I18N[lang] || setEn
  return d[k] || setEn[k]
}
