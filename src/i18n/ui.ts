export const LOCALES = ['en', 'ar', 'fr', 'ja', 'bg', 'ru', 'la'] as const;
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
  la: { name: 'Latin', native: 'Latina', speech: 'it-IT' },
};

export interface UIStrings {
  latest: string;
  about: string;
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

const CAT = (ai: string, tech: string, rel: string, oss: string, web: string) => ({
  AI: ai,
  Technology: tech,
  Relationships: rel,
  'Open Source': oss,
  Web: web,
});

export const UI: Record<Lang, UIStrings> = {
  en: {
    latest: 'Latest', about: 'About', home: 'Home', allArticles: 'All articles', theLatest: 'The latest',
    shortVersion: 'The short version', faqTitle: 'Questions readers ask', sources: 'Sources',
    toolsMentioned: 'Tools mentioned',
    disclosure:
      'Disclosure: some links above are affiliate links. If you buy through them this site may earn a commission at no extra cost to you. It never changes what gets covered or how it is rated.',
    related: 'Related', minRead: 'min read', listen: 'Listen', stop: 'Stop', autoDraft: 'automated draft',
    autoDraftTitle: 'Produced by an automated pipeline and checked automatically; corrections are published',
    categories: 'Categories', search: 'Search', continueReading: 'Continue reading',
    translatedFrom: 'Translated from English', readIn: 'Read in', noArticles: 'No articles in this language yet.',
    desks: 'Desks', footerLine: 'Independent reporting on AI, relationships and technology — sourced, human-reviewed, no paywall, no trackers.',
    cat: CAT('AI', 'Technology', 'Relationships', 'Open Source', 'Web'),
  },
  ar: {
    latest: 'الأحدث', about: 'حول', home: 'الرئيسية', allArticles: 'كل المقالات', theLatest: 'آخر الأخبار',
    shortVersion: 'النسخة المختصرة', faqTitle: 'أسئلة يطرحها القرّاء', sources: 'المصادر',
    toolsMentioned: 'الأدوات المذكورة',
    disclosure:
      'إفصاح: بعض الروابط أعلاه هي روابط تابعة. إذا اشتريت عبرها فقد يكسب هذا الموقع عمولة من دون أي تكلفة إضافية عليك. لا يغيّر ذلك ما نغطيه ولا كيفية تقييمنا.',
    related: 'مقالات ذات صلة', minRead: 'دقيقة قراءة', listen: 'استمع', stop: 'إيقاف', autoDraft: 'مسودة آلية',
    autoDraftTitle: 'أُنتجت بواسطة خط أتمتة وخضعت لفحص آلي؛ وتُنشر التصحيحات علنًا',
    categories: 'التصنيفات', search: 'بحث', continueReading: 'متابعة القراءة',
    translatedFrom: 'مترجم من الإنجليزية', readIn: 'اقرأ بـ', noArticles: 'لا توجد مقالات بهذه اللغة بعد.',
    desks: 'الأقسام', footerLine: 'تغطية مستقلة للذكاء الاصطناعي والعلاقات والتقنية — بمصادر، بلا جدار دفع، بلا متتبعات.',
    cat: CAT('الذكاء الاصطناعي', 'التقنية', 'العلاقات', 'المصادر المفتوحة', 'الويب'),
  },
  fr: {
    latest: 'Derniers', about: 'À propos', home: 'Accueil', allArticles: 'Tous les articles', theLatest: 'À la une',
    shortVersion: 'La version courte', faqTitle: 'Questions des lecteurs', sources: 'Sources',
    toolsMentioned: 'Outils cités',
    disclosure:
      'Divulgation : certains liens ci-dessus sont des liens affiliés. Si vous achetez par leur intermédiaire, le site peut percevoir une commission sans surcoût pour vous. Cela ne change jamais ce qui est couvert ni la façon dont c’est évalué.',
    related: 'À lire aussi', minRead: 'min de lecture', listen: 'Écouter', stop: 'Arrêter', autoDraft: 'brouillon automatisé',
    autoDraftTitle: 'Produit par une chaîne automatisée et vérifié automatiquement ; les corrections sont publiées',
    categories: 'Catégories', search: 'Recherche', continueReading: 'Reprendre la lecture',
    translatedFrom: 'Traduit de l’anglais', readIn: 'Lire en', noArticles: 'Aucun article dans cette langue pour le moment.',
    desks: 'Rubriques', footerLine: 'Enquêtes indépendantes sur l’IA, les relations et la technologie — sourcées, sans péage, sans traceurs.',
    cat: CAT('IA', 'Technologie', 'Relations', 'Open Source', 'Web'),
  },
  ja: {
    latest: '最新', about: '概要', home: 'ホーム', allArticles: 'すべての記事', theLatest: '最新記事',
    shortVersion: '要約', faqTitle: '読者からの質問', sources: '出典', toolsMentioned: '紹介したツール',
    disclosure:
      '開示：上記のリンクにはアフィリエイトリンクが含まれます。リンク経由で購入された場合、追加費用なしで当サイトに手数料が入ることがあります。取り上げる内容や評価が変わることはありません。',
    related: '関連記事', minRead: '分で読了', listen: '聴く', stop: '停止', autoDraft: '自動下書き',
    autoDraftTitle: '自動パイプラインで生成し、自動チェックを通過しています。修正は公開されます',
    categories: 'カテゴリー', search: '検索', continueReading: '続きを読む',
    translatedFrom: '英語からの翻訳', readIn: '言語を切替', noArticles: 'この言語の記事はまだありません。',
    desks: '分野', footerLine: 'AI・人間関係・テクノロジーを独立取材。出典明記、追跡なし。',
    cat: CAT('AI', 'テクノロジー', '人間関係', 'オープンソース', 'ウェブ'),
  },
  bg: {
    latest: 'Последни', about: 'Относно', home: 'Начало', allArticles: 'Всички статии', theLatest: 'Последно',
    shortVersion: 'Накратко', faqTitle: 'Въпроси на читателите', sources: 'Източници',
    toolsMentioned: 'Споменати инструменти',
    disclosure:
      'Разкриване: някои връзки по-горе са партньорски. Ако купите през тях, сайтът може да получи комисиона без допълнителни разходи за вас. Това никога не променя какво отразяваме и как го оценяваме.',
    related: 'Свързани', minRead: 'мин. четене', listen: 'Слушай', stop: 'Стоп', autoDraft: 'автоматизирана чернова',
    autoDraftTitle: 'Създадено от автоматизиран процес и проверено автоматично; корекциите се публикуват',
    categories: 'Категории', search: 'Търсене', continueReading: 'Продължи четенето',
    translatedFrom: 'Превод от английски', readIn: 'Чети на', noArticles: 'Все още няма статии на този език.',
    desks: 'Раздели', footerLine: 'Независимо отразяване на ИИ, отношения и технологии — с източници, без платен достъп, без проследяване.',
    cat: CAT('ИИ', 'Технологии', 'Отношения', 'Отворен код', 'Уеб'),
  },
  ru: {
    latest: 'Последние', about: 'О проекте', home: 'Главная', allArticles: 'Все статьи', theLatest: 'Главное',
    shortVersion: 'Кратко', faqTitle: 'Вопросы читателей', sources: 'Источники',
    toolsMentioned: 'Упомянутые инструменты',
    disclosure:
      'Раскрытие: некоторые ссылки выше являются партнёрскими. Если вы совершите покупку по ним, сайт может получить комиссию без дополнительных затрат для вас. Это никогда не влияет на то, о чём мы пишем и как оцениваем.',
    related: 'Похожие статьи', minRead: 'мин чтения', listen: 'Слушать', stop: 'Стоп', autoDraft: 'автоматический черновик',
    autoDraftTitle: 'Подготовлено автоматическим конвейером и проверено автоматически; исправления публикуются',
    categories: 'Категории', search: 'Поиск', continueReading: 'Продолжить чтение',
    translatedFrom: 'Переведено с английского', readIn: 'Читать на', noArticles: 'Статей на этом языке пока нет.',
    desks: 'Разделы', footerLine: 'Независимые материалы об ИИ, отношениях и технологиях — с источниками, без платного доступа и трекеров.',
    cat: CAT('ИИ', 'Технологии', 'Отношения', 'Открытый код', 'Веб'),
  },
  la: {
    latest: 'Novissima', about: 'De nobis', home: 'Domus', allArticles: 'Omnia scripta', theLatest: 'In primis',
    shortVersion: 'Breve', faqTitle: 'Quaestiones legentium', sources: 'Fontes', toolsMentioned: 'Instrumenta memorata',
    disclosure:
      'Declaratio: nonnulli nexus supra socii sunt. Si per eos emeris, hic situs mercedem capere potest sine sumptu tuo addito. Id numquam mutat quae tractemus aut quomodo iudicemus.',
    related: 'Similia', minRead: 'minuta legendi', listen: 'Audi', stop: 'Desine', autoDraft: 'scheda automata',
    autoDraftTitle: 'A machina confecta et a machina examinata; correctiones palam eduntur',
    categories: 'Categoriae', search: 'Quaerere', continueReading: 'Perge legere',
    translatedFrom: 'Ex Anglico conversum', readIn: 'Lege', noArticles: 'Nulla scripta hac lingua adhuc.',
    desks: 'Partes', footerLine: 'Relatio independens de intellegentia artificiali, necessitudinibus, technologia — cum fontibus, sine pretio, sine vestigiis.',
    cat: CAT('Intellegentia artificialis', 'Technologia', 'Necessitudines', 'Fons apertus', 'Interrete'),
  },
};

export const tOf = (lang: string): UIStrings => UI[(LOCALES as readonly string[]).includes(lang) ? (lang as Lang) : 'en'];
export const isRtl = (lang: string) => RTL_LANGS.includes(lang as Lang);
export const speechLang = (lang: string) => LANG_META[(LOCALES as readonly string[]).includes(lang) ? (lang as Lang) : 'en'].speech;
export const nativeOf = (lang: string) => LANG_META[(LOCALES as readonly string[]).includes(lang) ? (lang as Lang) : 'en'].native;

/** id of a blog entry without the .<lang> suffix the translator appends */
export const baseId = (id: string) => id.replace(/\.(ar|fr|ja|bg|ru|la)$/, '');
export const langOf = (data: { lang?: string }) => (data.lang && (LOCALES as readonly string[]).includes(data.lang) ? data.lang : 'en');
