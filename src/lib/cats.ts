/* Lebensbereich-Namen in allen Oberflaechen-Sprachen (generiert 01.12.2026).
   Schluessel = Wert im Datenfeld "cats". */
export type CatLabel = Record<string, string>

const CATS: Record<string, CatLabel> = {
  alltag: { de: 'Alltag', en: 'Everyday life', es: 'Vida diaria', fr: 'Vie quotidienne', it: 'Vita quotidiana', pt: 'Dia a dia', tr: 'Günlük yaşam', ar: 'الحياة اليومية', ru: 'Повседневность', pl: 'Codzienność', uk: 'Повсякдення' },
  behoerden: { de: 'Behörden', en: 'Authorities', es: 'Autoridades', fr: 'Administration', it: 'Autorità', pt: 'Autoridades', tr: 'Resmi daireler', ar: 'السلطات', ru: 'Ведомства', pl: 'Urzędy', uk: 'Установи' },
  arbeit: { de: 'Arbeit', en: 'Work', es: 'Trabajo', fr: 'Travail', it: 'Lavoro', pt: 'Trabalho', tr: 'İş', ar: 'العمل', ru: 'Работа', pl: 'Praca', uk: 'Робота' },
  gesundheit: { de: 'Gesundheit', en: 'Health', es: 'Salud', fr: 'Santé', it: 'Salute', pt: 'Saúde', tr: 'Sağlık', ar: 'الصحة', ru: 'Здоровье', pl: 'Zdrowie', uk: 'Здоров’я' },
  wohnen: { de: 'Wohnen', en: 'Housing', es: 'Vivienda', fr: 'Logement', it: 'Abitare', pt: 'Moradia', tr: 'Konut', ar: 'السكن', ru: 'Жильё', pl: 'Mieszkanie', uk: 'Житло' },
  einkaufen: { de: 'Einkaufen', en: 'Shopping', es: 'Compras', fr: 'Achats', it: 'Acquisti', pt: 'Compras', tr: 'Alışveriş', ar: 'التسوق', ru: 'Покупки', pl: 'Zakupy', uk: 'Покупки' },
  reisen: { de: 'Reisen', en: 'Travel', es: 'Viajes', fr: 'Voyages', it: 'Viaggi', pt: 'Viagens', tr: 'Seyahat', ar: 'السفر', ru: 'Путешествия', pl: 'Podróże', uk: 'Подорожі' },
  familie: { de: 'Familie', en: 'Family', es: 'Familia', fr: 'Famille', it: 'Famiglia', pt: 'Família', tr: 'Aile', ar: 'الأسرة', ru: 'Семья', pl: 'Rodzina', uk: 'Сім’я' },
  bildung: { de: 'Bildung', en: 'Education', es: 'Educación', fr: 'Éducation', it: 'Istruzione', pt: 'Educação', tr: 'Eğitim', ar: 'التعليم', ru: 'Образование', pl: 'Edukacja', uk: 'Освіта' },
  freizeit: { de: 'Freizeit', en: 'Leisure', es: 'Ocio', fr: 'Loisirs', it: 'Tempo libero', pt: 'Lazer', tr: 'Boş zaman', ar: 'وقت الفراغ', ru: 'Досуг', pl: 'Czas wolny', uk: 'Дозвілля' },
  telefon: { de: 'Telefon', en: 'Telephone', es: 'Teléfono', fr: 'Téléphone', it: 'Telefono', pt: 'Telefone', tr: 'Telefon', ar: 'الهاتف', ru: 'Телефон', pl: 'Telefon', uk: 'Телефон' },
  bank: { de: 'Bank', en: 'Bank', es: 'Banco', fr: 'Banque', it: 'Banca', pt: 'Banco', tr: 'Banka', ar: 'البنك', ru: 'Банк', pl: 'Bank', uk: 'Банк' },
  gastro: { de: 'Gastro', en: 'Dining', es: 'Restauración', fr: 'Restauration', it: 'Ristorazione', pt: 'Restauração', tr: 'Yeme içme', ar: 'المطاعم', ru: 'Общепит', pl: 'Gastronomia', uk: 'Гастрономія' },
  handwerk: { de: 'Handwerk', en: 'Crafts', es: 'Artesanía', fr: 'Artisanat', it: 'Artigianato', pt: 'Artesanato', tr: 'Zanaat', ar: 'الحرف', ru: 'Ремесло', pl: 'Rzemiosło', uk: 'Ремесло' },
  technik: { de: 'Technik', en: 'Technology', es: 'Tecnología', fr: 'Technique', it: 'Tecnica', pt: 'Tecnologia', tr: 'Teknoloji', ar: 'التقنية', ru: 'Техника', pl: 'Technika', uk: 'Техніка' },
  pflege: { de: 'Pflege', en: 'Care', es: 'Cuidados', fr: 'Soins', it: 'Cura', pt: 'Cuidados', tr: 'Bakım', ar: 'الرعاية', ru: 'Уход', pl: 'Opieka', uk: 'Догляд' },
  logistik: { de: 'Logistik', en: 'Logistics', es: 'Logística', fr: 'Logistique', it: 'Logistica', pt: 'Logística', tr: 'Lojistik', ar: 'اللوجستيات', ru: 'Логистика', pl: 'Logistyka', uk: 'Логістика' },
  bau: { de: 'Bau', en: 'Construction', es: 'Construcción', fr: 'Construction', it: 'Costruzione', pt: 'Construção', tr: 'İnşaat', ar: 'البناء', ru: 'Стройка', pl: 'Budowa', uk: 'Будівництво' },
  buero: { de: 'Büro', en: 'Office', es: 'Oficina', fr: 'Bureau', it: 'Ufficio', pt: 'Escritório', tr: 'Ofis', ar: 'المكتب', ru: 'Офис', pl: 'Biuro', uk: 'Офіс' },
  recht: { de: 'Recht', en: 'Law', es: 'Derecho', fr: 'Droit', it: 'Diritto', pt: 'Direito', tr: 'Hukuk', ar: 'القانون', ru: 'Право', pl: 'Prawo', uk: 'Право' },
}

export const CAT_KEYS = Object.keys(CATS)

export function catLabel(lang: string, key: string): string {
  const row = CATS[key]
  if (!row) return key
  return row[lang] || row.en || key
}

/* Hilfetext unter den Lebensbereichen */
const HINT: Record<string, string> = {
  de: 'Abwählen, was du nicht brauchst — diese Wörter kommen dann nicht.',
  en: 'Deselect what you do not need — those words will not appear.',
  es: 'Desactiva lo que no necesites: esas palabras no aparecerán.',
  fr: "Désélectionne ce dont tu n'as pas besoin — ces mots n'apparaîtront pas.",
  it: 'Deseleziona ciò che non ti serve: quelle parole non compariranno.',
  pt: 'Desativa o que não precisas — essas palavras não aparecem.',
  tr: 'İhtiyacın olmayanı kapat — o kelimeler görünmez.',
  ar: 'ألغِ ما لا تحتاجه — لن تظهر تلك الكلمات.',
  ru: 'Отключи ненужное — эти слова не появятся.',
  pl: 'Odznacz, czego nie potrzebujesz — te słowa się nie pojawią.',
  uk: 'Вимкни непотрібне — ці слова не з’являться.',
}

export function lifeAreasHint(lang: string): string {
  return HINT[lang] || HINT.en
}
