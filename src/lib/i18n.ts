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


const setIt: Record<SetKey, string> = {
  settingsTitle: 'Impostazioni', nativeLang: 'Lingua madre', explainIn: 'Spiegazioni in',
  autoNative: 'Automatico (lingua madre)', german: 'Tedesco',
  grading: 'Valutazione', simpleGrade: 'Semplice (giusto/sbagliato)', advancedGrade: 'Avanzata (4 livelli)',
  cardType: 'Tipo di carta', onlyWords: 'Solo parole', onlySentences: 'Solo frasi', both: 'Entrambi',
  direction: 'Direzione di apprendimento', onlyUnderstand: 'Solo capire', understandSpeak: 'Capire + parlare', onlySpeak: 'Solo parlare',
  order: 'Ordine', byFrequency: 'Per frequenza', mixed: 'Misto',
  lifeAreas: 'Ambiti di vita', region: 'Regione', everydayLanguage: 'Lingua quotidiana',
  slang: 'Gergo', slangHint: 'Lingua colloquiale di CH, AT e DE',
  vulgar: 'Espressioni volgari', vulgarHint: 'Disattivate per impostazione predefinita',
  operation: 'Comandi', textInput: 'Scrittura', textInputHint: 'Scrivi la risposta — solo indizio, valuti tu',
  readAloud: 'Lettura ad alta voce', readAloudHint: 'Attiva la voce (pulsante ▶ su ogni carta)',
  autoRead: 'Quando leggere automaticamente?', onlyButton: 'Solo con pulsante', afterInput: 'Dopo la scrittura', afterSolution: 'Dopo la soluzione',
  timer: 'Cronometro', timerHint: 'Mostra il tempo per carta', darkTheme: 'Tema scuro', darkHint: 'Chiaro o scuro',
  newPerDay: 'Nuove carte al giorno', reviewsPerDay: 'Ripassi al giorno', reviewsHint: 'Standard 120 — evita arretrati',
  redeemCode: 'Riscatta codice', accountBackup: 'Account e backup', feedbackReport: 'Commenti e segnalazioni', save: 'Salva',
}

const setPt: Record<SetKey, string> = {
  settingsTitle: 'Definições', nativeLang: 'Língua materna', explainIn: 'Explicações em',
  autoNative: 'Automático (língua materna)', german: 'Alemão',
  grading: 'Avaliação', simpleGrade: 'Simples (certo/errado)', advancedGrade: 'Avançada (4 níveis)',
  cardType: 'Tipo de cartão', onlyWords: 'Só palavras', onlySentences: 'Só frases', both: 'Ambos',
  direction: 'Direção de aprendizagem', onlyUnderstand: 'Só compreender', understandSpeak: 'Compreender + falar', onlySpeak: 'Só falar',
  order: 'Ordem', byFrequency: 'Por frequência', mixed: 'Misturado',
  lifeAreas: 'Áreas da vida', region: 'Região', everydayLanguage: 'Língua do dia a dia',
  slang: 'Gíria', slangHint: 'Língua coloquial de CH, AT e DE',
  vulgar: 'Expressões vulgares', vulgarHint: 'Desativadas por padrão',
  operation: 'Controlos', textInput: 'Escrita', textInputHint: 'Escreve a resposta — só dica, avalias tu',
  readAloud: 'Ler em voz alta', readAloudHint: 'Ativar voz (botão ▶ em cada cartão)',
  autoRead: 'Quando ler automaticamente?', onlyButton: 'Só com botão', afterInput: 'Após escrever', afterSolution: 'Após a solução',
  timer: 'Cronómetro', timerHint: 'Mostrar tempo por cartão', darkTheme: 'Tema escuro', darkHint: 'Claro ou escuro',
  newPerDay: 'Cartões novos por dia', reviewsPerDay: 'Revisões por dia', reviewsHint: 'Padrão 120 — evita atrasos',
  redeemCode: 'Resgatar código', accountBackup: 'Conta e cópia', feedbackReport: 'Comentários e erros', save: 'Guardar',
}

const setTr: Record<SetKey, string> = {
  settingsTitle: 'Ayarlar', nativeLang: 'Ana dil', explainIn: 'Açıklamalar',
  autoNative: 'Otomatik (ana dil)', german: 'Almanca',
  grading: 'Değerlendirme', simpleGrade: 'Basit (doğru/yanlış)', advancedGrade: 'Gelişmiş (4 seviye)',
  cardType: 'Kart türü', onlyWords: 'Sadece kelimeler', onlySentences: 'Sadece cümleler', both: 'İkisi',
  direction: 'Öğrenme yönü', onlyUnderstand: 'Sadece anlama', understandSpeak: 'Anlama + konuşma', onlySpeak: 'Sadece konuşma',
  order: 'Sıra', byFrequency: 'Sıklığa göre', mixed: 'Karışık',
  lifeAreas: 'Yaşam alanları', region: 'Bölge', everydayLanguage: 'Günlük dil',
  slang: 'Argo', slangHint: 'CH, AT ve DE günlük dili',
  vulgar: 'Kaba ifadeler', vulgarHint: 'Varsayılan olarak kapalı',
  operation: 'Kontroller', textInput: 'Yazma', textInputHint: 'Cevabı yaz — sadece ipucu, değerlendirme sende',
  readAloud: 'Sesli okuma', readAloudHint: 'Sesi aç (her kartta ▶ düğmesi)',
  autoRead: 'Ne zaman otomatik okunsun?', onlyButton: 'Sadece düğmeyle', afterInput: 'Yazdıktan sonra', afterSolution: 'Çözümden sonra',
  timer: 'Zamanlayıcı', timerHint: 'Kart başına süreyi göster', darkTheme: 'Koyu tema', darkHint: 'Açık veya koyu',
  newPerDay: 'Günlük yeni kart', reviewsPerDay: 'Günlük tekrar', reviewsHint: 'Varsayılan 120 — birikmeyi önler',
  redeemCode: 'Kod kullan', accountBackup: 'Hesap ve yedek', feedbackReport: 'Geri bildirim ve hata bildir', save: 'Kaydet',
}

const setAr: Record<SetKey, string> = {
  settingsTitle: 'الإعدادات', nativeLang: 'اللغة الأم', explainIn: 'الشروحات بـ',
  autoNative: 'تلقائي (اللغة الأم)', german: 'الألمانية',
  grading: 'التقييم', simpleGrade: 'بسيط (صحيح/خطأ)', advancedGrade: 'متقدم (4 مستويات)',
  cardType: 'نوع البطاقة', onlyWords: 'كلمات فقط', onlySentences: 'جمل فقط', both: 'كلاهما',
  direction: 'اتجاه التعلم', onlyUnderstand: 'الفهم فقط', understandSpeak: 'فهم + تحدث', onlySpeak: 'التحدث فقط',
  order: 'الترتيب', byFrequency: 'حسب التكرار', mixed: 'مختلط',
  lifeAreas: 'مجالات الحياة', region: 'المنطقة', everydayLanguage: 'اللغة اليومية',
  slang: 'العامية', slangHint: 'لغة عامية من سويسرا والنمسا وألمانيا',
  vulgar: 'عبارات نابية', vulgarHint: 'مطفأة افتراضياً',
  operation: 'التحكم', textInput: 'الكتابة', textInputHint: 'اكتب الإجابة — مجرد تلميح، التقييم لك',
  readAloud: 'القراءة بصوت عال', readAloudHint: 'تفعيل الصوت (زر ▶ على كل بطاقة)',
  autoRead: 'متى تُقرأ تلقائياً؟', onlyButton: 'بالزر فقط', afterInput: 'بعد الكتابة', afterSolution: 'بعد الحل',
  timer: 'المؤقت', timerHint: 'إظهار الوقت لكل بطاقة', darkTheme: 'تصميم داكن', darkHint: 'فاتح أو داكن',
  newPerDay: 'بطاقات جديدة يومياً', reviewsPerDay: 'مراجعات يومياً', reviewsHint: 'الافتراضي 120 — يمنع التراكم',
  redeemCode: 'استبدال رمز', accountBackup: 'الحساب والنسخ', feedbackReport: 'ملاحظات وإبلاغ عن أخطاء', save: 'حفظ',
}

const setRu: Record<SetKey, string> = {
  settingsTitle: 'Настройки', nativeLang: 'Родной язык', explainIn: 'Объяснения на',
  autoNative: 'Автоматически (родной язык)', german: 'Немецкий',
  grading: 'Оценка', simpleGrade: 'Простая (верно/неверно)', advancedGrade: 'Расширенная (4 уровня)',
  cardType: 'Тип карточки', onlyWords: 'Только слова', onlySentences: 'Только предложения', both: 'Оба',
  direction: 'Направление обучения', onlyUnderstand: 'Только понимание', understandSpeak: 'Понимание + речь', onlySpeak: 'Только речь',
  order: 'Порядок', byFrequency: 'По частоте', mixed: 'Смешанный',
  lifeAreas: 'Сферы жизни', region: 'Регион', everydayLanguage: 'Бытовая речь',
  slang: 'Сленг', slangHint: 'Разговорная речь CH, AT и DE',
  vulgar: 'Грубые выражения', vulgarHint: 'По умолчанию выключено',
  operation: 'Управление', textInput: 'Ввод текста', textInputHint: 'Введите ответ — только подсказка, оценка за вами',
  readAloud: 'Озвучивание', readAloudHint: 'Включить речь (кнопка ▶ на карточке)',
  autoRead: 'Когда читать автоматически?', onlyButton: 'Только по кнопке', afterInput: 'После ввода', afterSolution: 'После решения',
  timer: 'Таймер', timerHint: 'Показывать время на карточку', darkTheme: 'Тёмная тема', darkHint: 'Светлая или тёмная',
  newPerDay: 'Новых карточек в день', reviewsPerDay: 'Повторений в день', reviewsHint: 'По умолчанию 120 — без завала',
  redeemCode: 'Активировать код', accountBackup: 'Аккаунт и резервная копия', feedbackReport: 'Отзывы и ошибки', save: 'Сохранить',
}

const setPl: Record<SetKey, string> = {
  settingsTitle: 'Ustawienia', nativeLang: 'Język ojczysty', explainIn: 'Wyjaśnienia w',
  autoNative: 'Automatycznie (język ojczysty)', german: 'Niemiecki',
  grading: 'Ocena', simpleGrade: 'Prosta (dobrze/źle)', advancedGrade: 'Rozszerzona (4 poziomy)',
  cardType: 'Typ karty', onlyWords: 'Tylko słowa', onlySentences: 'Tylko zdania', both: 'Oba',
  direction: 'Kierunek nauki', onlyUnderstand: 'Tylko rozumieć', understandSpeak: 'Rozumieć + mówić', onlySpeak: 'Tylko mówić',
  order: 'Kolejność', byFrequency: 'Według częstotliwości', mixed: 'Mieszana',
  lifeAreas: 'Obszary życia', region: 'Region', everydayLanguage: 'Język codzienny',
  slang: 'Slang', slangHint: 'Mowa potoczna CH, AT i DE',
  vulgar: 'Wyrażenia wulgarne', vulgarHint: 'Domyślnie wyłączone',
  operation: 'Sterowanie', textInput: 'Pisanie', textInputHint: 'Wpisz odpowiedź — tylko podpowiedź, oceniasz sam',
  readAloud: 'Czytanie na głos', readAloudHint: 'Włącz mowę (przycisk ▶ na karcie)',
  autoRead: 'Kiedy czytać automatycznie?', onlyButton: 'Tylko przyciskiem', afterInput: 'Po wpisaniu', afterSolution: 'Po rozwiązaniu',
  timer: 'Czasomierz', timerHint: 'Pokazuj czas na kartę', darkTheme: 'Ciemny motyw', darkHint: 'Jasny lub ciemny',
  newPerDay: 'Nowe karty dziennie', reviewsPerDay: 'Powtórki dziennie', reviewsHint: 'Domyślnie 120 — bez zaległości',
  redeemCode: 'Zrealizuj kod', accountBackup: 'Konto i kopia', feedbackReport: 'Opinie i błędy', save: 'Zapisz',
}

const setUk: Record<SetKey, string> = {
  settingsTitle: 'Налаштування', nativeLang: 'Рідна мова', explainIn: 'Пояснення мовою',
  autoNative: 'Автоматично (рідна мова)', german: 'Німецька',
  grading: 'Оцінювання', simpleGrade: 'Просте (правильно/неправильно)', advancedGrade: 'Розширене (4 рівні)',
  cardType: 'Тип картки', onlyWords: 'Лише слова', onlySentences: 'Лише речення', both: 'Обидва',
  direction: 'Напрям навчання', onlyUnderstand: 'Лише розуміння', understandSpeak: 'Розуміння + мовлення', onlySpeak: 'Лише мовлення',
  order: 'Порядок', byFrequency: 'За частотою', mixed: 'Змішаний',
  lifeAreas: 'Сфери життя', region: 'Регіон', everydayLanguage: 'Побутова мова',
  slang: 'Сленг', slangHint: 'Розмовна мова CH, AT і DE',
  vulgar: 'Грубі вирази', vulgarHint: 'Вимкнено за замовчуванням',
  operation: 'Керування', textInput: 'Введення', textInputHint: 'Введи відповідь — лише підказка, оцінюєш ти',
  readAloud: 'Озвучення', readAloudHint: 'Увімкнути мовлення (кнопка ▶ на картці)',
  autoRead: 'Коли читати автоматично?', onlyButton: 'Лише кнопкою', afterInput: 'Після введення', afterSolution: 'Після рішення',
  timer: 'Таймер', timerHint: 'Показувати час на картку', darkTheme: 'Темна тема', darkHint: 'Світла або темна',
  newPerDay: 'Нових карток на день', reviewsPerDay: 'Повторень на день', reviewsHint: 'Стандарт 120 — без завалів',
  redeemCode: 'Активувати код', accountBackup: 'Акаунт і резервна копія', feedbackReport: 'Відгуки та помилки', save: 'Зберегти',
}

const SETTINGS_I18N: Record<string, Record<SetKey, string>> = {
  de: setDe, en: setEn, es: setEs, it: setIt, pt: setPt, tr: setTr,
  ar: setAr, ru: setRu, pl: setPl, uk: setUk,
}

export function setText(lang: string, k: SetKey): string {
  const d = SETTINGS_I18N[lang] || setEn
  return d[k] || setEn[k]
}

/* --- Startseite / Anmeldung (Renato 01.12.2026) --------------------------- */
export type HomeKey = 'headline' | 'whatLearn' | 'myPlan' | 'vocab' | 'signIn' | 'signOut' | 'email' | 'password'

const homeDe: Record<HomeKey, string> = {
  headline: 'Deutsch lernen — sofort loslegen', whatLearn: 'Was möchtest du lernen?',
  myPlan: 'Mein Lernplan', vocab: 'Wortschatz', signIn: 'Anmelden', signOut: 'Abmelden',
  email: 'E-Mail', password: 'Passwort',
}
const homeEn: Record<HomeKey, string> = {
  headline: 'Learn German — start right away', whatLearn: 'What do you want to learn?',
  myPlan: 'My study plan', vocab: 'Vocabulary', signIn: 'Sign in', signOut: 'Sign out',
  email: 'Email', password: 'Password',
}
const homeEs: Record<HomeKey, string> = {
  headline: 'Aprender alemán — empieza ya', whatLearn: '¿Qué quieres aprender?',
  myPlan: 'Mi plan de estudio', vocab: 'Vocabulario', signIn: 'Entrar', signOut: 'Salir',
  email: 'Correo', password: 'Contraseña',
}
const homeIt: Record<HomeKey, string> = {
  headline: 'Impara il tedesco — inizia subito', whatLearn: 'Cosa vuoi imparare?',
  myPlan: 'Il mio piano', vocab: 'Vocabolario', signIn: 'Accedi', signOut: 'Esci',
  email: 'Email', password: 'Password',
}
const homePt: Record<HomeKey, string> = {
  headline: 'Aprender alemão — começa já', whatLearn: 'O que queres aprender?',
  myPlan: 'O meu plano', vocab: 'Vocabulário', signIn: 'Entrar', signOut: 'Sair',
  email: 'Email', password: 'Palavra-passe',
}
const homeTr: Record<HomeKey, string> = {
  headline: 'Almanca öğren — hemen başla', whatLearn: 'Ne öğrenmek istiyorsun?',
  myPlan: 'Öğrenme planım', vocab: 'Kelime dağarcığı', signIn: 'Giriş yap', signOut: 'Çıkış yap',
  email: 'E-posta', password: 'Şifre',
}
const homeAr: Record<HomeKey, string> = {
  headline: 'تعلّم الألمانية — ابدأ فوراً', whatLearn: 'ماذا تريد أن تتعلم؟',
  myPlan: 'خطتي الدراسية', vocab: 'المفردات', signIn: 'تسجيل الدخول', signOut: 'خروج',
  email: 'البريد الإلكتروني', password: 'كلمة المرور',
}
const homeRu: Record<HomeKey, string> = {
  headline: 'Учим немецкий — начинайте сразу', whatLearn: 'Что вы хотите изучать?',
  myPlan: 'Мой план', vocab: 'Словарный запас', signIn: 'Войти', signOut: 'Выйти',
  email: 'Эл. почта', password: 'Пароль',
}
const homePl: Record<HomeKey, string> = {
  headline: 'Ucz się niemieckiego — zaczynaj od razu', whatLearn: 'Czego chcesz się uczyć?',
  myPlan: 'Mój plan nauki', vocab: 'Słownictwo', signIn: 'Zaloguj się', signOut: 'Wyloguj się',
  email: 'E-mail', password: 'Hasło',
}
const homeUk: Record<HomeKey, string> = {
  headline: 'Вивчай німецьку — починай одразу', whatLearn: 'Що ти хочеш вивчати?',
  myPlan: 'Мій план', vocab: 'Словниковий запас', signIn: 'Увійти', signOut: 'Вийти',
  email: 'Ел. пошта', password: 'Пароль',
}

const HOME_I18N: Record<string, Record<HomeKey, string>> = {
  de: homeDe, en: homeEn, es: homeEs, it: homeIt, pt: homePt, tr: homeTr,
  ar: homeAr, ru: homeRu, pl: homePl, uk: homeUk,
}

export function homeText(lang: string, k: HomeKey): string {
  return (HOME_I18N[lang] || homeEn)[k] || homeEn[k]
}

/* --- Pruefung & Fortschritt ------------------------------------------------- */
export type ExamKey = 'noExamWords' | 'examDone' | 'examWrong' | 'whatMeans' | 'cardsSeen' | 'progressPerLevel'

const examDe: Record<ExamKey, string> = {
  noExamWords: 'Keine Wörter für eine Prüfung verfügbar.', examDone: 'Prüfung abgeschlossen',
  examWrong: 'Diese Wörter waren falsch', whatMeans: 'Was bedeutet das?',
  cardsSeen: 'Karten gesehen', progressPerLevel: 'Fortschritt pro Stufe',
}
const examEn: Record<ExamKey, string> = {
  noExamWords: 'No words available for a test.', examDone: 'Test completed',
  examWrong: 'These words were wrong', whatMeans: 'What does this mean?',
  cardsSeen: 'Cards seen', progressPerLevel: 'Progress per level',
}
const examEs: Record<ExamKey, string> = {
  noExamWords: 'No hay palabras para el examen.', examDone: 'Examen terminado',
  examWrong: 'Estas palabras estaban mal', whatMeans: '¿Qué significa esto?',
  cardsSeen: 'Tarjetas vistas', progressPerLevel: 'Progreso por nivel',
}
const examIt: Record<ExamKey, string> = {
  noExamWords: 'Nessuna parola per la prova.', examDone: 'Prova completata',
  examWrong: 'Queste parole erano sbagliate', whatMeans: 'Cosa significa?',
  cardsSeen: 'Carte viste', progressPerLevel: 'Progresso per livello',
}
const examPt: Record<ExamKey, string> = {
  noExamWords: 'Sem palavras para o teste.', examDone: 'Teste concluído',
  examWrong: 'Estas palavras estavam erradas', whatMeans: 'O que significa isto?',
  cardsSeen: 'Cartões vistos', progressPerLevel: 'Progresso por nível',
}
const examTr: Record<ExamKey, string> = {
  noExamWords: 'Sınav için kelime yok.', examDone: 'Sınav tamamlandı',
  examWrong: 'Bu kelimeler yanlıştı', whatMeans: 'Bu ne anlama geliyor?',
  cardsSeen: 'Görülen kartlar', progressPerLevel: 'Seviye başına ilerleme',
}
const examAr: Record<ExamKey, string> = {
  noExamWords: 'لا توجد كلمات للاختبار.', examDone: 'اكتمل الاختبار',
  examWrong: 'هذه الكلمات كانت خاطئة', whatMeans: 'ماذا يعني هذا؟',
  cardsSeen: 'البطاقات المشاهدة', progressPerLevel: 'التقدم حسب المستوى',
}
const examRu: Record<ExamKey, string> = {
  noExamWords: 'Нет слов для экзамена.', examDone: 'Экзамен завершён',
  examWrong: 'Эти слова были неверны', whatMeans: 'Что это значит?',
  cardsSeen: 'Просмотрено карточек', progressPerLevel: 'Прогресс по уровню',
}
const examPl: Record<ExamKey, string> = {
  noExamWords: 'Brak słów do testu.', examDone: 'Test zakończony',
  examWrong: 'Te słowa były błędne', whatMeans: 'Co to znaczy?',
  cardsSeen: 'Wyświetlone karty', progressPerLevel: 'Postęp według poziomu',
}
const examUk: Record<ExamKey, string> = {
  noExamWords: 'Немає слів для іспиту.', examDone: 'Іспит завершено',
  examWrong: 'Ці слова були неправильні', whatMeans: 'Що це означає?',
  cardsSeen: 'Переглянуто карток', progressPerLevel: 'Прогрес за рівнем',
}

const EXAM_I18N: Record<string, Record<ExamKey, string>> = {
  de: examDe, en: examEn, es: examEs, it: examIt, pt: examPt, tr: examTr,
  ar: examAr, ru: examRu, pl: examPl, uk: examUk,
}

export function examText(lang: string, k: ExamKey): string {
  return (EXAM_I18N[lang] || examEn)[k] || examEn[k]
}

/* --- Preise ----------------------------------------------------------------- */
export type PriceKey = 'prices' | 'free' | 'freeHint' | 'proTitle' | 'proIncludes' | 'fieldPacks' | 'allLanguages' | 'pay' | 'invoice' | 'company' | 'seats' | 'companyGets'

const prDe: Record<PriceKey, string> = {
  prices: 'Preise', free: 'Gratis', freeHint: 'Für immer, ohne Konto möglich.', proTitle: 'Pro — Deutsch',
  proIncludes: 'In Pro enthalten', fieldPacks: 'Berufsfeld-Pakete', allLanguages: 'Alle Sprachen',
  pay: 'Bezahlen', invoice: 'Rechnung (Betriebe)', company: 'Firmenlizenzen', seats: 'Sitze',
  companyGets: 'Was Betriebe bekommen',
}
const prEn: Record<PriceKey, string> = {
  prices: 'Prices', free: 'Free', freeHint: 'Forever, no account needed.', proTitle: 'Pro — German',
  proIncludes: 'Included in Pro', fieldPacks: 'Job-field packs', allLanguages: 'All languages',
  pay: 'Pay', invoice: 'Invoice (companies)', company: 'Company licences', seats: 'Seats',
  companyGets: 'What companies get',
}
const prEs: Record<PriceKey, string> = {
  prices: 'Precios', free: 'Gratis', freeHint: 'Para siempre, sin cuenta.', proTitle: 'Pro — Alemán',
  proIncludes: 'Incluido en Pro', fieldPacks: 'Paquetes profesionales', allLanguages: 'Todos los idiomas',
  pay: 'Pagar', invoice: 'Factura (empresas)', company: 'Licencias de empresa', seats: 'Puestos',
  companyGets: 'Qué reciben las empresas',
}
const prIt: Record<PriceKey, string> = {
  prices: 'Prezzi', free: 'Gratis', freeHint: 'Per sempre, senza account.', proTitle: 'Pro — Tedesco',
  proIncludes: 'Incluso in Pro', fieldPacks: 'Pacchetti professionali', allLanguages: 'Tutte le lingue',
  pay: 'Paga', invoice: 'Fattura (aziende)', company: 'Licenze aziendali', seats: 'Posti',
  companyGets: 'Cosa ricevono le aziende',
}
const prPt: Record<PriceKey, string> = {
  prices: 'Preços', free: 'Grátis', freeHint: 'Para sempre, sem conta.', proTitle: 'Pro — Alemão',
  proIncludes: 'Incluído no Pro', fieldPacks: 'Pacotes profissionais', allLanguages: 'Todos os idiomas',
  pay: 'Pagar', invoice: 'Fatura (empresas)', company: 'Licenças de empresa', seats: 'Lugares',
  companyGets: 'O que as empresas recebem',
}
const prTr: Record<PriceKey, string> = {
  prices: 'Fiyatlar', free: 'Ücretsiz', freeHint: 'Sonsuza kadar, hesapsız.', proTitle: 'Pro — Almanca',
  proIncludes: 'Pro içinde', fieldPacks: 'Meslek paketleri', allLanguages: 'Tüm diller',
  pay: 'Öde', invoice: 'Fatura (şirketler)', company: 'Şirket lisansları', seats: 'Koltuk',
  companyGets: 'Şirketler ne alır',
}
const prAr: Record<PriceKey, string> = {
  prices: 'الأسعار', free: 'مجاناً', freeHint: 'للأبد، دون حساب.', proTitle: 'برو — الألمانية',
  proIncludes: 'متضمن في برو', fieldPacks: 'حزم مهنية', allLanguages: 'جميع اللغات',
  pay: 'ادفع', invoice: 'فاتورة (الشركات)', company: 'تراخيص الشركات', seats: 'مقاعد',
  companyGets: 'ما تحصل عليه الشركات',
}
const prRu: Record<PriceKey, string> = {
  prices: 'Цены', free: 'Бесплатно', freeHint: 'Навсегда, без аккаунта.', proTitle: 'Pro — немецкий',
  proIncludes: 'Входит в Pro', fieldPacks: 'Профессиональные пакеты', allLanguages: 'Все языки',
  pay: 'Оплатить', invoice: 'Счёт (компании)', company: 'Лицензии для компаний', seats: 'Места',
  companyGets: 'Что получают компании',
}
const prPl: Record<PriceKey, string> = {
  prices: 'Ceny', free: 'Bezpłatnie', freeHint: 'Na zawsze, bez konta.', proTitle: 'Pro — niemiecki',
  proIncludes: 'W cenie Pro', fieldPacks: 'Pakiety branżowe', allLanguages: 'Wszystkie języki',
  pay: 'Zapłać', invoice: 'Faktura (firmy)', company: 'Licencje firmowe', seats: 'Miejsca',
  companyGets: 'Co otrzymują firmy',
}
const prUk: Record<PriceKey, string> = {
  prices: 'Ціни', free: 'Безкоштовно', freeHint: 'Назавжди, без акаунта.', proTitle: 'Pro — німецька',
  proIncludes: 'Входить у Pro', fieldPacks: 'Професійні пакети', allLanguages: 'Усі мови',
  pay: 'Сплатити', invoice: 'Рахунок (компанії)', company: 'Ліцензії для компаній', seats: 'Місця',
  companyGets: 'Що отримують компанії',
}

const PRICE_I18N: Record<string, Record<PriceKey, string>> = {
  de: prDe, en: prEn, es: prEs, it: prIt, pt: prPt, tr: prTr,
  ar: prAr, ru: prRu, pl: prPl, uk: prUk,
}

export function priceText(lang: string, k: PriceKey): string {
  return (PRICE_I18N[lang] || prEn)[k] || prEn[k]
}

/* --- Feedback --------------------------------------------------------------- */
export type FbKey = 'title' | 'cardError' | 'typo' | 'suggestion' | 'other' | 'general' | 'tooShort' | 'sending' | 'send'

const fbDe: Record<FbKey, string> = { title: 'Feedback & Fehler melden', cardError: 'Fehler an dieser Karte', typo: 'Schreibfehler / Tippfehler', suggestion: 'Verbesserungsvorschlag', other: 'Sonstiges', general: 'Allgemeines Feedback zur App', tooShort: 'Bitte kurz beschreiben, was nicht stimmt.', sending: 'Wird gesendet …', send: 'Senden' }
const fbEn: Record<FbKey, string> = { title: 'Feedback & report errors', cardError: 'Error on this card', typo: 'Spelling / typo', suggestion: 'Suggestion', other: 'Other', general: 'General feedback about the app', tooShort: 'Please describe briefly what is wrong.', sending: 'Sending …', send: 'Send' }
const fbEs: Record<FbKey, string> = { title: 'Comentarios e informar errores', cardError: 'Error en esta tarjeta', typo: 'Falta / errata', suggestion: 'Sugerencia', other: 'Otro', general: 'Comentario general sobre la app', tooShort: 'Describe brevemente qué está mal.', sending: 'Enviando …', send: 'Enviar' }
const fbIt: Record<FbKey, string> = { title: 'Commenti e segnalazioni', cardError: 'Errore su questa carta', typo: 'Errore di scrittura', suggestion: 'Suggerimento', other: 'Altro', general: 'Commento generale sull\'app', tooShort: 'Descrivi brevemente cosa non va.', sending: 'Invio …', send: 'Invia' }
const fbPt: Record<FbKey, string> = { title: 'Comentários e erros', cardError: 'Erro neste cartão', typo: 'Gralha / erro', suggestion: 'Sugestão', other: 'Outro', general: 'Comentário geral sobre a app', tooShort: 'Descreve brevemente o que está mal.', sending: 'A enviar …', send: 'Enviar' }
const fbTr: Record<FbKey, string> = { title: 'Geri bildirim ve hata', cardError: 'Bu kartta hata', typo: 'Yazım hatası', suggestion: 'Öneri', other: 'Diğer', general: 'Uygulama hakkında genel geri bildirim', tooShort: 'Lütfen kısaca neyin yanlış olduğunu yaz.', sending: 'Gönderiliyor …', send: 'Gönder' }
const fbAr: Record<FbKey, string> = { title: 'ملاحظات وإبلاغ عن أخطاء', cardError: 'خطأ في هذه البطاقة', typo: 'خطأ إملائي', suggestion: 'اقتراح', other: 'أخرى', general: 'ملاحظة عامة عن التطبيق', tooShort: 'يرجى وصف المشكلة باختصار.', sending: 'جارٍ الإرسال …', send: 'إرسال' }
const fbRu: Record<FbKey, string> = { title: 'Отзывы и ошибки', cardError: 'Ошибка на карточке', typo: 'Опечатка', suggestion: 'Предложение', other: 'Другое', general: 'Общий отзыв о приложении', tooShort: 'Кратко опишите, что не так.', sending: 'Отправка …', send: 'Отправить' }
const fbPl: Record<FbKey, string> = { title: 'Opinie i błędy', cardError: 'Błąd na tej karcie', typo: 'Literówka', suggestion: 'Sugestia', other: 'Inne', general: 'Ogólna opinia o aplikacji', tooShort: 'Krótko opisz, co jest nie tak.', sending: 'Wysyłanie …', send: 'Wyślij' }
const fbUk: Record<FbKey, string> = { title: 'Відгуки та помилки', cardError: 'Помилка на картці', typo: 'Друкова помилка', suggestion: 'Пропозиція', other: 'Інше', general: 'Загальний відгук про застосунок', tooShort: 'Коротко опиши, що не так.', sending: 'Надсилання …', send: 'Надіслати' }

const FB_I18N: Record<string, Record<FbKey, string>> = { de: fbDe, en: fbEn, es: fbEs, it: fbIt, pt: fbPt, tr: fbTr, ar: fbAr, ru: fbRu, pl: fbPl, uk: fbUk }

export function fbText(lang: string, k: FbKey): string {
  return (FB_I18N[lang] || fbEn)[k] || fbEn[k]
}

/* --- Startseite: Fliesstext und Auswahl ------------------------------------ */
export type Home2Key = 'intro' | 'dirU' | 'dirB' | 'dirS' | 'dirHint' | 'perDay'

const h2de: Record<Home2Key, string> = { intro: 'Kein Download, kein Setup. Wort für Wort nach Häufigkeit, mit Spaced Repetition wie Anki — nur einfacher.', dirU: 'Nur verstehen', dirB: 'Verstehen + sprechen', dirS: 'Nur sprechen', dirHint: '«Verstehen + sprechen» ist der empfohlene Standard: erst erkennen, dann produzieren.', perDay: 'Wörter/Tag' }
const h2en: Record<Home2Key, string> = { intro: 'No download, no setup. Word by word by frequency, with spaced repetition like Anki — just simpler.', dirU: 'Understand only', dirB: 'Understand + speak', dirS: 'Speak only', dirHint: '“Understand + speak” is the recommended default: recognise first, then produce.', perDay: 'words/day' }
const h2es: Record<Home2Key, string> = { intro: 'Sin descargas ni configuración. Palabra por palabra por frecuencia, con repetición espaciada como Anki, pero más simple.', dirU: 'Solo entender', dirB: 'Entender + hablar', dirS: 'Solo hablar', dirHint: '«Entender + hablar» es lo recomendado: primero reconocer, luego producir.', perDay: 'palabras/día' }
const h2fr: Record<Home2Key, string> = { intro: 'Aucun téléchargement, aucune configuration. Mot après mot selon la fréquence, avec répétition espacée comme Anki — en plus simple.', dirU: 'Comprendre seulement', dirB: 'Comprendre + parler', dirS: 'Parler seulement', dirHint: '« Comprendre + parler » est la recommandation : reconnaître d\'abord, produire ensuite.', perDay: 'mots/jour' }
const h2it: Record<Home2Key, string> = { intro: 'Nessun download, nessuna configurazione. Parola per parola per frequenza, con ripetizione spaziata come Anki — ma più semplice.', dirU: 'Solo capire', dirB: 'Capire + parlare', dirS: 'Solo parlare', dirHint: '«Capire + parlare» è lo standard consigliato: prima riconoscere, poi produrre.', perDay: 'parole/giorno' }
const h2pt: Record<Home2Key, string> = { intro: 'Sem download, sem configuração. Palavra a palavra por frequência, com repetição espaçada como o Anki — mas mais simples.', dirU: 'Só compreender', dirB: 'Compreender + falar', dirS: 'Só falar', dirHint: '«Compreender + falar» é o padrão recomendado: primeiro reconhecer, depois produzir.', perDay: 'palavras/dia' }
const h2tr: Record<Home2Key, string> = { intro: 'İndirme yok, kurulum yok. Sıklığa göre kelime kelime, Anki gibi aralıklı tekrar — sadece daha basit.', dirU: 'Sadece anlama', dirB: 'Anlama + konuşma', dirS: 'Sadece konuşma', dirHint: '«Anlama + konuşma» önerilen standarttır: önce tanı, sonra üret.', perDay: 'kelime/gün' }
const h2ar: Record<Home2Key, string> = { intro: 'بدون تنزيل أو إعداد. كلمة بكلمة حسب التكرار، مع التكرار المتباعد مثل أنكي — لكن أبسط.', dirU: 'الفهم فقط', dirB: 'فهم + تحدث', dirS: 'التحدث فقط', dirHint: '«فهم + تحدث» هو الخيار الموصى به: التعرف أولاً ثم الإنتاج.', perDay: 'كلمة/يوم' }
const h2ru: Record<Home2Key, string> = { intro: 'Без загрузки и настроек. Слово за словом по частоте, с интервальным повторением как в Anki — только проще.', dirU: 'Только понимание', dirB: 'Понимание + речь', dirS: 'Только речь', dirHint: '«Понимание + речь» — рекомендуемый вариант: сначала узнавание, затем продукция.', perDay: 'слов/день' }
const h2pl: Record<Home2Key, string> = { intro: 'Bez pobierania i konfiguracji. Słowo po słowie według częstotliwości, z powtórkami jak w Anki — tylko prościej.', dirU: 'Tylko rozumieć', dirB: 'Rozumieć + mówić', dirS: 'Tylko mówić', dirHint: '«Rozumieć + mówić» to zalecany standard: najpierw rozpoznawanie, potem produkcja.', perDay: 'słów/dzień' }
const h2uk: Record<Home2Key, string> = { intro: 'Без завантажень і налаштувань. Слово за словом за частотою, з інтервальним повторенням як в Anki — лише простіше.', dirU: 'Лише розуміння', dirB: 'Розуміння + мовлення', dirS: 'Лише мовлення', dirHint: '«Розуміння + мовлення» — рекомендований варіант: спершу впізнавання, потім продукція.', perDay: 'слів/день' }

const HOME2: Record<string, Record<Home2Key, string>> = { de: h2de, en: h2en, es: h2es, fr: h2fr, it: h2it, pt: h2pt, tr: h2tr, ar: h2ar, ru: h2ru, pl: h2pl, uk: h2uk }

export function home2(lang: string, k: Home2Key): string {
  return (HOME2[lang] || h2en)[k] || h2en[k]
}
