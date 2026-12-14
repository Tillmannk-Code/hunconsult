export const contact = {
  phoneDisplay: '+36 30 392 9103',
  phoneHref: 'tel:+36303929103',
  whatsappHref: 'https://wa.me/36303929103',
  email: 'mail@hunconsult.com',
  company: 'HUNCONSULT Kft.',
  street: 'XXI. utca 8.',
  city: '2315 Szigethalom',
  country: 'Ungarn',
}

const base = 'https://hunconsult.com'

export const navigation = [
  { label: 'Leistungen', href: '#leistungen' },
  { label: 'Ablauf', href: '#ablauf' },
  { label: 'Die Kft.', href: '#kft' },
  { label: 'Referenzen', href: '#referenzen' },
  { label: 'FAQ', href: '#faq' },
  { label: 'HUNBLOG', href: '#hunblog' },
]

export const footerColumns = [
  {
    title: 'Leistungsumfang',
    links: [
      { label: 'Firmengründung', href: `${base}/firma-in-ungarn-gruenden/` },
      { label: 'Buchhaltung', href: `${base}/buchhaltung-kft-ungarn/` },
      { label: 'Bankkonto', href: `${base}/bankkonto-in-ungarn/` },
      { label: 'Firmenumzug', href: `${base}/firmenumzug-ungarn/` },
      { label: 'Steuerliche Begleitung', href: `${base}/leistungsumfang/` },
      { label: 'Substanz', href: `${base}/substanz-ungarn-firma/` },
    ],
  },
  {
    title: 'Kft.',
    links: [
      { label: 'Kft. gründen', href: `${base}/kft-in-ungarn-gruenden/` },
      { label: 'Kft. ändern', href: `${base}/kft-aendern-ungarn/` },
      { label: 'Kft. schließen', href: `${base}/kft-schliessen-ungarn/` },
      { label: 'Kft. – Vorteile', href: `${base}/kft-vs-gmbh/` },
      { label: 'Kft. – Notdienst', href: `${base}/kft-notdienst-mit-hunconsult/` },
      { label: 'Kft. – Kosten', href: `${base}/kosten-kft-gruendung-ungarn/` },
    ],
  },
  {
    title: 'Kontakt',
    links: [
      { label: 'Norbert Péter', href: `${base}/ueber-norbert-peter-hunconsult/` },
      { label: 'HUNBLOG', href: `${base}/hunblog/` },
      { label: 'Impressum', href: `${base}/impressum/` },
      { label: 'Datenschutz', href: `${base}/datenschutz/` },
      { label: 'AGB', href: `${base}/agb/` },
    ],
  },
]

export const tagline =
  'HUNCONSULT – Firmengründung in Ungarn, deutschsprachig begleitet. Klar planen. Belastbar umsetzen.'

export const megaNav = [
  { label: 'Leistungsumfang', links: footerColumns[0].links },
  { label: 'Kft. gründen', links: footerColumns[1].links },
  { label: 'Kontakt', links: footerColumns[2].links.filter((l) => l.label !== 'HUNBLOG') },
]

export const blogHref = `${base}/hunblog/`

export const heroSlides = [
  {
    image: '/images/beratung-gespraech.webp',
    eyebrow: 'Firmengründung in Ungarn',
    title: 'Kft. in Ungarn gründen',
    text: 'Ihr Gründungspaket mit persönlicher Begleitung auf Deutsch.',
  },
  {
    image: '/images/ud2.webp',
    eyebrow: 'Norbert Péter und HUNCONSULT',
    title: 'Persönlich begleitet',
    text: 'Ich bin Norbert Péter. Ihr Ansprechpartner – auch nach der Gründung.',
  },
]

export const fullservice = [
  'Vorbereitung auf Deutsch',
  'Begleitung zu Behörden',
  'Persönliche Gründungsbegleitung',
  'Deutschsprachige Buchhaltung',
  'Begleitung zur Bank',
  'Betreuung nach der Gründung',
]

export const searchTopics = [
  { label: 'Firma in Ungarn gründen', href: `${base}/firma-in-ungarn-gruenden/` },
  { label: 'Kft. und Körperschaftsteuer', href: `${base}/kft-vs-gmbh/` },
  { label: 'Bankkonto und IBAN', href: `${base}/bankkonto-in-ungarn/` },
  { label: 'Buchhaltung und Steuerberatung', href: `${base}/buchhaltung-kft-ungarn/` },
]

export const contactTopics = [
  'Neue Kft. in Ungarn',
  'Bestehende Kft.',
  'Erweiterung nach Ungarn',
  'Umzug und unternehmerische Tätigkeit',
  'Noch nicht sicher',
]

export const footerServices = [
  { label: 'Firmengründung in Ungarn', href: `${base}/firma-in-ungarn-gruenden/` },
  { label: 'Betrieb in Ungarn vorbereiten', href: `${base}/leistungsumfang/` },
  { label: 'Deutschsprachige Begleitung', href: `${base}/begleitung-gruendung-ungarn/` },
  { label: 'Bankkonto und IBAN', href: `${base}/bankkonto-in-ungarn/` },
  { label: 'Laufende Organisation', href: `${base}/buchhaltung-kft-ungarn/` },
]

export const footerInfo = [
  { label: 'Firmengründung in Ungarn', href: `${base}/kft-in-ungarn-gruenden/` },
  { label: 'Voraussetzungen und Unterlagen', href: `${base}/kft-in-ungarn-gruenden/` },
  { label: 'Kosten und Leistungsumfang', href: `${base}/kosten-kft-gruendung-ungarn/` },
  { label: 'Leistungen', href: `${base}/leistungsumfang/` },
  { label: 'Kontakt', href: '#kontakt' },
]

export const legalLinks = [
  { label: 'Datenschutz', href: `${base}/datenschutz/` },
  { label: 'Impressum', href: `${base}/impressum/` },
  { label: 'AGB', href: `${base}/agb/` },
]

export const pillars = [
  {
    title: 'Klarer Ablauf',
    text: 'Ich erkläre Ihnen jeden Schritt, bevor es weitergeht. So wissen Sie, welche Unterlagen wir vorbereiten und welcher Termin folgt.',
  },
  {
    title: 'Deutschsprachig',
    text: 'Gespräche, Erklärungen und Rückfragen sind auf Deutsch möglich – bei der Gründung, bei Bank und Behörden sowie zur Buchhaltung.',
  },
  {
    title: 'Klare Rollen',
    text: 'Ich organisiere den Ablauf. Meine unabhängigen Partner-Anwälte und Partner-Steuerberater übernehmen ihre jeweiligen Fachaufgaben.',
  },
  {
    title: 'Laufender Betrieb',
    text: 'Nach der Eintragung bleibe ich erreichbar. Die laufende Buchhaltung und steuerliche Betreuung übernehmen unsere zuständigen Partner.',
  },
]

export const steps = [
  {
    title: 'So starten wir',
    text: 'Sie erreichen mich persönlich. Im ersten Gespräch höre ich mir Ihr Vorhaben an und beantworte Ihre Fragen zum Ablauf.',
  },
  {
    title: 'Ihr Vorhaben',
    text: 'Zuerst besprechen wir Ihre Tätigkeit und wer an der Gesellschaft beteiligt sein soll. Danach bereiten wir die nötigen Angaben und Unterlagen für die Partner-Anwälte vor.',
  },
  {
    title: 'Die Gründung',
    text: 'Meine Partner-Anwälte erstellen die Gesellschaftsunterlagen und übernehmen die rechtlichen Schritte. Mein Team und ich stimmen die weiteren Termine mit Ihnen ab und begleiten Sie bei Bank und Behörden.',
  },
]

export const stats = [
  { value: '9', unit: '%', label: 'Körperschaftsteuer' },
  { value: '1', unit: 'Kopf', label: 'Norbert Péter persönlich' },
  { value: '3', unit: 'Länder', label: 'Deutschland, Österreich und die Schweiz' },
  { value: '100', unit: '%', label: 'Diskrete Abwicklung' },
]

export const afterFounding = [
  'Sie erreichen mich per Telefon, E-Mail und WhatsApp.',
  'Ihre Buchhaltungsfragen werden auf Deutsch beantwortet.',
  'Die laufende steuerliche Betreuung übernehmen unsere Partner.',
]

export const useCases = [
  {
    title: 'Onlinegeschäft',
    text: 'Sie entwickeln Software oder verkaufen digitale Leistungen. Wir besprechen, wo Sie arbeiten und wo Ihre Kunden sitzen. Steuerliche Fragen dazu klären die zuständigen Partner.',
  },
  {
    title: 'Warenhandel',
    text: 'Sie kaufen und verkaufen Waren über Ungarn. Wir besprechen Ihre Lieferwege und bereiten die Gesellschaft, den Banktermin und die Zusammenarbeit mit der Buchhaltung vor.',
  },
  {
    title: 'Umzug nach Ungarn',
    text: 'Sie möchten Ihr Unternehmen gründen, bevor Sie nach Ungarn ziehen. Wir planen die Gründung gemeinsam und trennen dabei die geschäftlichen Schritte von Ihrem privaten Umzug.',
  },
]

export const testimonials = [
  {
    quote:
      'Der Tag war klar vorbereitet: Gesellschaftszweck, Notar und Bank waren aufeinander abgestimmt. Zusätzlich erhielt ich wertvolle Kontakte zu ungarischen Geschäftspartnern. Alles lief strukturiert und ohne unnötige Wartezeiten.',
    name: 'Viktor K.',
    role: 'Beteiligungen & Trading',
  },
  {
    quote:
      'Ich hatte zunächst Sorge vor unnötigem organisatorischem Aufwand. Stattdessen waren die Unterlagen vorbereitet, die Termine abgestimmt und die Schritte bei Behörden und Bank verständlich. Die Gründung verlief deutlich strukturierter als erwartet.',
    name: 'Matthias S.',
  },
  {
    quote:
      'Bei Behördengängen und Bankterminen war spürbar, dass die Abläufe vorbereitet und die richtigen Ansprechpartner bekannt waren. Ich wurde persönlich und respektvoll durch die einzelnen Schritte geführt.',
    name: 'Dr. Aris V.',
  },
  {
    quote:
      'Die Unterlagen waren im Vorfeld sauber vorbereitet. Dadurch konnten die Termine bei den Behörden konzentriert und ohne unnötige Rückfragen erledigt werden.',
    name: 'Jens-Uwe R.',
    role: 'Logistik & Fuhrpark',
  },
  {
    quote:
      'Besonders hilfreich war die sorgfältige Vorbereitung des Gesellschaftszwecks. Dadurch konnte der Banktermin zügig durchgeführt werden. Die Struktur war auf mein Vorhaben zugeschnitten.',
    name: 'Sascha M.',
  },
  {
    quote:
      'Die Abläufe waren klar, die Ansprechpartner erreichbar und die Umsetzung unkompliziert. Diese verlässliche Begleitung war für mich entscheidend.',
    name: 'Alois H.',
    role: 'Landwirtschaft & Agrarhandel',
  },
  {
    quote:
      'Die organisatorische Vorbereitung und die Abstimmung mit dem Bankinstitut waren ausgesprochen effizient. Besonders überzeugt hat mich, dass behördliche Anforderungen bereits bei der Ausarbeitung des Unternehmensgegenstands berücksichtigt wurden.',
    name: 'Dr. Justus v. S.',
  },
  {
    quote:
      'Die ungarischen Unterlagen waren für mich zunächst schwer einzuordnen. Die einzelnen Schritte wurden mir auf Deutsch erklärt und vor Ort begleitet. Dadurch konnte ich die Termine bei Finanzamt und Bank sicher und zügig absolvieren.',
    name: 'Basti R.',
    role: 'Crypto-Trading',
  },
]

export const faqs = [
  {
    q: 'Was ist eine Kft.?',
    a: 'Kft. steht für Korlátolt Felelősségű Társaság. Das ist eine ungarische Gesellschaft mit beschränkter Haftung, vergleichbar mit der deutschen GmbH.',
  },
  {
    q: 'Wie hoch ist das Stammkapital?',
    a: 'Mindestens 3 Millionen Forint. Wie Sie das Kapital einbringen, besprechen Sie mit dem beauftragten ungarischen Rechtsanwalt.',
  },
  {
    q: 'Wie hoch ist die Körperschaftsteuer?',
    a: 'Der allgemeine Satz beträgt 9 % auf den steuerpflichtigen Gewinn. Weitere Steuern und Abgaben können hinzukommen. Die Details für Ihre Gesellschaft erläutern Ihnen die Partner-Steuerberater.',
  },
  {
    q: 'Wie lange dauert die Gründung?',
    a: 'Das hängt von den Unterlagen, den rechtlichen Prüfungen und den erforderlichen Terminen ab. Ich bespreche mit Ihnen den Ablauf, sobald wir Ihr Vorhaben kennen. Eine feste Dauer verspreche ich nicht.',
  },
  {
    q: 'Ist die Buchhaltung auf Deutsch?',
    a: 'Ja. Sie können Ihre Fragen zur laufenden Buchhaltung auf Deutsch stellen. Die zuständigen unabhängigen Partner kümmern sich um die Buchhaltung und steuerliche Betreuung.',
  },
  {
    q: 'Bleibe ich bei Bank und Behörden allein?',
    a: 'Nein. Die erforderlichen Termine begleiten wir persönlich. Mit Ihnen sprechen wir auf Deutsch, mit den ungarischen Stellen auf Ungarisch.',
  },
  {
    q: 'Wer übernimmt Recht, Steuern und Buchhaltung?',
    a: 'Die Rechtsfragen bearbeiten unsere unabhängigen Partner-Anwälte. Für Steuern und Buchhaltung sind die Partner-Steuerberater beziehungsweise Steuerbüros zuständig. Ich organisiere die Zusammenarbeit.',
  },
]

export const posts = [
  {
    title: 'Erster Kontoabgleich einer Kft.: Wenn Zahlung und Rechnung nicht zusammenpassen',
    href: `${base}/kft-erster-kontoabgleich-rechnung-zahlung/`,
    image: '/images/blog/kontoabgleich.webp',
    category: 'Laufender Betrieb',
  },
  {
    title: 'Kft.-Gründung: Was die Rückmeldung des Registergerichts bedeutet',
    href: `${base}/kft-gruendung-ungarn-registergericht-rueckmeldung/`,
    image: '/images/blog/registergericht.png',
    category: 'Firmengründung in Ungarn',
  },
  {
    title: 'Sitz, Betriebsstätte oder Zweigniederlassung: Welche Adresse gehört in die Kft?',
    href: `${base}/kft-ungarn-sitz-betriebsstaette-zweigniederlassung/`,
    image: '/images/blog/sitz-betriebsstaette.png',
    category: 'Firmengründung in Ungarn',
  },
  {
    title: 'TEÁOR’25: Was der Tätigkeitscode aussagt – und was nicht',
    href: `${base}/teaor-25-taetigkeitscode-ungarn-betriebserlaubnis/`,
    image: '/images/blog/teaor.jpg',
    category: 'Firmengründung in Ungarn',
  },
  {
    title: 'Rechnungen 2027: Was eine Kft. mit deutschen Kunden klären sollte',
    href: `${base}/rechnungen-2027-kft-deutsche-kunden/`,
    image: '/images/blog/rechnungen-2027.webp',
    category: 'Steuern & Rechnungen',
  },
  {
    title: 'Energietechnik in Ungarn: Wann lohnt sich ein eigener Servicebetrieb?',
    href: `${base}/energietechnik-ungarn-servicebetrieb/`,
    image: '/images/blog/energietechnik.webp',
    category: 'Branchen',
  },
]
