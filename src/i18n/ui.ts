export const LOCALES = ['en', 'ar', 'fr', 'ja', 'bg', 'ru', 'es'] as const;
export type Lang = (typeof LOCALES)[number];
export const DEFAULT_LANG: Lang = 'en';
export const RTL_LANGS: Lang[] = ['ar'];

export const LANG_META: Record<Lang, { name: string; native: string; speech: string }> = {
  en: { name: 'English', native: 'English', speech: 'en-US' },
  ar: { name: 'Arabic', native: 'العربية', speech: 'ar-SA' },
  fr: { name: 'French', native: 'Français', speech: 'fr-FR' },
  ja: { name: 'Japanese', native: '日本語', speech: 'ja-JP' },
  bg: { name: 'Bulgarian', native: 'Български', speech: 'bg-BG' },
  ru: { name: 'Russian', native: 'Русский', speech: 'ru-RU' },
  es: { name: 'Spanish', native: 'Español', speech: 'es-ES' },
};

export interface UIStrings {
  latest: string;
  about: string;
  tools: string;
  play: string;
  home: string;
  allArticles: string;
  theLatest: string;
  shortVersion: string;
  faqTitle: string;
  sources: string;
  toolsMentioned: string;
  disclosure: string;
  related: string;
  minRead: string;
  listen: string;
  stop: string;
  autoDraft: string;
  autoDraftTitle: string;
  categories: string;
  search: string;
  continueReading: string;
  translatedFrom: string;
  readIn: string;
  noArticles: string;
  desks: string;
  footerLine: string;
  cat: Record<string, string>;
}

const CAT = (ai: string, tech: string, psych: string, oss: string, web: string) => ({
  AI: ai,
  Technology: tech,
  Psychology: psych,
  'Open Source': oss,
  Web: web,
});

export const UI: Record<Lang, UIStrings> = {
  en: {
    latest: 'Latest', about: 'About', tools: 'Tools', play: 'Play', home: 'Home', allArticles: 'All articles', theLatest: 'The latest',
    shortVersion: 'The short version', faqTitle: 'Questions readers ask', sources: 'Sources',
    toolsMentioned: 'Tools mentioned',
    disclosure:
      'Disclosure: some links above are affiliate links. If you buy through them this site may earn a commission at no extra cost to you. It never changes what gets covered or how it is rated.',
    related: 'Related', minRead: 'min read', listen: 'Listen', stop: 'Stop', autoDraft: 'automated draft',
    autoDraftTitle: 'Produced by an automated pipeline and checked automatically; corrections are published',
    categories: 'Categories', search: 'Search', continueReading: 'Continue reading',
    translatedFrom: 'Translated from English', readIn: 'Read in', noArticles: 'No articles in this language yet.',
    desks: 'Desks', footerLine: 'Notes on AI, psychology and software by Mr Salih. No paywall, no ads, no advertising cookies or cross-site tracking.',
    cat: CAT('AI', 'Technology', 'Psychology', 'Open Source', 'Web'),
  },
  ar: {
    latest: 'الأحدث', about: 'حول', tools: 'أدوات', play: 'العب', home: 'الرئيسية', allArticles: 'كل المقالات', theLatest: 'آخر الأخبار',
    shortVersion: 'النسخة المختصرة', faqTitle: 'أسئلة يطرحها القرّاء', sources: 'المصادر',
    toolsMentioned: 'الأدوات المذكورة',
    disclosure:
      'إفصاح: بعض الروابط أعلاه هي روابط تابعة. إذا اشتريت عبرها فقد يكسب هذا الموقع عمولة من دون أي تكلفة إضافية عليك. لا يغيّر ذلك ما نغطيه ولا كيفية تقييمنا.',
    related: 'مقالات ذات صلة', minRead: 'دقيقة قراءة', listen: 'استمع', stop: 'إيقاف', autoDraft: 'مسودة آلية',
    autoDraftTitle: 'أُنتجت بواسطة خط أتمتة وخضعت لفحص آلي؛ وتُنشر التصحيحات علنًا',
    categories: 'التصنيفات', search: 'بحث', continueReading: 'متابعة القراءة',
    translatedFrom: 'مترجم من الإنجليزية', readIn: 'اقرأ بـ', noArticles: 'لا توجد مقالات بهذه اللغة بعد.',
    desks: 'الأقسام', footerLine: 'مقالات عن الذكاء الاصطناعي وعلم النفس والبرمجيات بقلم السيد صالح. بلا جدار دفع، بلا إعلانات، بلا كوكيز إعلانية ولا تتبّع عبر المواقع.',
    cat: CAT('الذكاء الاصطناعي', 'التقنية', 'علم النفس', 'المصادر المفتوحة', 'الويب'),
  },
  fr: {
    latest: 'Derniers', about: 'À propos', tools: 'Outils', play: 'Jouer', home: 'Accueil', allArticles: 'Tous les articles', theLatest: 'À la une',
    shortVersion: 'La version courte', faqTitle: 'Questions des lecteurs', sources: 'Sources',
    toolsMentioned: 'Outils cités',
    disclosure:
      'Divulgation : certains liens ci-dessus sont des liens affiliés. Si vous achetez par leur intermédiaire, le site peut percevoir une commission sans surcoût pour vous. Cela ne change jamais ce qui est couvert ni la façon dont c’est évalué.',
    related: 'À lire aussi', minRead: 'min de lecture', listen: 'Écouter', stop: 'Arrêter', autoDraft: 'brouillon automatisé',
    autoDraftTitle: 'Produit par une chaîne automatisée et vérifié automatiquement ; les corrections sont publiées',
    categories: 'Catégories', search: 'Recherche', continueReading: 'Reprendre la lecture',
    translatedFrom: 'Traduit de l’anglais', readIn: 'Lire en', noArticles: 'Aucun article dans cette langue pour le moment.',
    desks: 'Rubriques', footerLine: 'Notes sur l’IA, la psychologie et le logiciel, par Mr Salih. Sans péage, sans publicité, sans cookies publicitaires ni suivi entre sites.',
    cat: CAT('IA', 'Technologie', 'Psychologie', 'Open Source', 'Web'),
  },
  ja: {
    latest: '最新', about: '概要', tools: 'ツール', play: '遊ぶ', home: 'ホーム', allArticles: 'すべての記事', theLatest: '最新記事',
    shortVersion: '要約', faqTitle: '読者からの質問', sources: '出典', toolsMentioned: '紹介したツール',
    disclosure:
      '開示：上記のリンクにはアフィリエイトリンクが含まれます。リンク経由で購入された場合、追加費用なしで当サイトに手数料が入ることがあります。取り上げる内容や評価が変わることはありません。',
    related: '関連記事', minRead: '分で読了', listen: '聴く', stop: '停止', autoDraft: '自動下書き',
    autoDraftTitle: '自動パイプラインで生成し、自動チェックを通過しています。修正は公開されます',
    categories: 'カテゴリー', search: '検索', continueReading: '続きを読む',
    translatedFrom: '英語からの翻訳', readIn: '言語を切替', noArticles: 'この言語の記事はまだありません。',
    desks: '分野', footerLine: 'AI・心理学・ソフトウェアについての記事。著者はMr Salih。課金なし、広告なし、広告Cookieやサイト間追跡なし。',
    cat: CAT('AI', 'テクノロジー', '心理学', 'オープンソース', 'ウェブ'),
  },
  bg: {
    latest: 'Последни', about: 'Относно', tools: 'Инструменти', play: 'Играй', home: 'Начало', allArticles: 'Всички статии', theLatest: 'Последно',
    shortVersion: 'Накратко', faqTitle: 'Въпроси на читателите', sources: 'Източници',
    toolsMentioned: 'Споменати инструменти',
    disclosure:
      'Разкриване: някои връзки по-горе са партньорски. Ако купите през тях, сайтът може да получи комисиона без допълнителни разходи за вас. Това никога не променя какво отразяваме и как го оценяваме.',
    related: 'Свързани', minRead: 'мин. четене', listen: 'Слушай', stop: 'Стоп', autoDraft: 'автоматизирана чернова',
    autoDraftTitle: 'Създадено от автоматизиран процес и проверено автоматично; корекциите се публикуват',
    categories: 'Категории', search: 'Търсене', continueReading: 'Продължи четенето',
    translatedFrom: 'Превод от английски', readIn: 'Чети на', noArticles: 'Все още няма статии на този език.',
    desks: 'Раздели', footerLine: 'Бележки за ИИ, психологията и софтуера от г-н Салих. Без платен достъп, без реклами, без рекламни бисквитки и проследяване между сайтове.',
    cat: CAT('ИИ', 'Технологии', 'Психология', 'Отворен код', 'Уеб'),
  },
  ru: {
    latest: 'Последние', about: 'О проекте', tools: 'Инструменты', play: 'Играть', home: 'Главная', allArticles: 'Все статьи', theLatest: 'Главное',
    shortVersion: 'Кратко', faqTitle: 'Вопросы читателей', sources: 'Источники',
    toolsMentioned: 'Упомянутые инструменты',
    disclosure:
      'Раскрытие: некоторые ссылки выше являются партнёрскими. Если вы совершите покупку по ним, сайт может получить комиссию без дополнительных затрат для вас. Это никогда не влияет на то, о чём мы пишем и как оцениваем.',
    related: 'Похожие статьи', minRead: 'мин чтения', listen: 'Слушать', stop: 'Стоп', autoDraft: 'автоматический черновик',
    autoDraftTitle: 'Подготовлено автоматическим конвейером и проверено автоматически; исправления публикуются',
    categories: 'Категории', search: 'Поиск', continueReading: 'Продолжить чтение',
    translatedFrom: 'Переведено с английского', readIn: 'Читать на', noArticles: 'Статей на этом языке пока нет.',
    desks: 'Разделы', footerLine: 'Заметки об ИИ, психологии и софте от г-на Салиха. Без платного доступа, без рекламы, без рекламных cookie и межсайтового трекинга.',
    cat: CAT('ИИ', 'Технологии', 'Психология', 'Открытый код', 'Веб'),
  },
  es: {
    latest: 'Últimos', about: 'Acerca de', tools: 'Herramientas', play: 'Jugar', home: 'Inicio', allArticles: 'Todos los artículos', theLatest: 'Lo último',
    shortVersion: 'En resumen', faqTitle: 'Preguntas de los lectores', sources: 'Fuentes', toolsMentioned: 'Herramientas mencionadas',
    disclosure:
      'Divulgación: algunos enlaces son de afiliados. Si compras a través de ellos, este sitio puede recibir una comisión sin coste adicional para ti. Nunca cambia lo que cubrimos ni cómo lo valoramos.',
    related: 'Relacionados', minRead: 'min de lectura', listen: 'Escuchar', stop: 'Detener', autoDraft: 'borrador automático',
    autoDraftTitle: 'Producido por una cadena automática y revisado automáticamente; las correcciones se publican',
    categories: 'Categorías', search: 'Buscar', continueReading: 'Seguir leyendo',
    translatedFrom: 'Traducido del inglés', readIn: 'Leer en', noArticles: 'Aún no hay artículos en este idioma.',
    desks: 'Secciones', footerLine: 'Apuntes sobre IA, psicología y software, por Mr Salih. Sin muro de pago, sin anuncios, sin cookies publicitarias ni seguimiento entre sitios.',
    cat: CAT('IA', 'Tecnología', 'Psicología', 'Código abierto', 'Web'),
  },
};

export const tOf = (lang: string): UIStrings => UI[(LOCALES as readonly string[]).includes(lang) ? (lang as Lang) : 'en'];
export const isRtl = (lang: string) => RTL_LANGS.includes(lang as Lang);
export const speechLang = (lang: string) => LANG_META[(LOCALES as readonly string[]).includes(lang) ? (lang as Lang) : 'en'].speech;
export const nativeOf = (lang: string) => LANG_META[(LOCALES as readonly string[]).includes(lang) ? (lang as Lang) : 'en'].native;

/** id of a blog entry without the .<lang> suffix the translator appends */
export const baseId = (id: string) => id.replace(/\.(ar|fr|ja|bg|ru|es)$/, '');
export const langOf = (data: { lang?: string }) => (data.lang && (LOCALES as readonly string[]).includes(data.lang) ? data.lang : 'en');
