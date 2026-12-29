/** Translated copy for the localised tool and game pages (ar, fr). */
export interface LocalTool {
  title: string; description: string; h1: string; lede: string; appName: string;
  badge: string; homeLabel: string; toolsLabel: string; faqTitle: string; moreLabel: string;
  faqs: { q: string; a: string }[]; steps: { name: string; text: string }[];
  features: string[]; prose: string; others: { href: string; label: string }[];
}
export const EN_PATHS: Record<string, string> = {
  "arabic-tashkeel": "/tools/arabic-tashkeel/",
  "name-generator": "/tools/name-generator/",
  "image-compressor": "/tools/image-compressor/",
  "image-to-pdf": "/tools/image-to-pdf/",
  "fancy-text": "/tools/fancy-text/",
  "word-game": "/play/word-game/"
};
export const LOCAL_TOOLS: Record<string, Record<'ar' | 'fr', LocalTool>> = {
 "arabic-tashkeel": {
  "ar": {
   "title": "تشكيل النصوص العربية — أضف الحركات أو أزلها في متصفحك مجانًا",
   "description": "أضف التشكيل (الحركات) إلى النص العربي بنموذج ذكي يعمل داخل متصفحك دون رفع النص، أو أزل التشكيل والتطويل لتنظيف النص للبحث. مجاني ويعمل دون اتصال.",
   "h1": "أداة التشكيل العربي",
   "lede": "أضف الحركات إلى النص العربي العادي بنموذج تشكيل آلي يعمل داخل المتصفح، أو أزل التشكيل والتطويل لتنظيف النص. الوضعان لا يرفعان أي شيء إلى أي خادم.",
   "appName": "أداة التشكيل العربي",
   "badge": "تعمل في متصفحك · بلا رفع · بلا حساب",
   "homeLabel": "الرئيسية",
   "toolsLabel": "الأدوات",
   "faqTitle": "أسئلة شائعة",
   "moreLabel": "أدوات أخرى",
   "faqs": [
    {
     "q": "كيف أضيف التشكيل إلى النص العربي؟",
     "a": "افتح تبويب «إضافة تشكيل»، الصق النص غير المشكّل واضغط الزر. يعمل نموذج صغير (22 ميغابايت) داخل جهازك ويضع الفتحة والضمة والكسرة والسكون والشدة والتنوين على الحروف."
    },
    {
     "q": "هل التشكيل الآلي دقيق؟",
     "a": "نسبة الخطأ تقارب 2% على العربية الفصحى الحديثة، وهي نسبة جيدة جدًا لأداة آلية، لكنها ليست مثالية: الأسماء الأجنبية والكلمات النادرة قد تأخذ حركة خاطئة. اقرأ الناتج قبل النشر، خاصة في النصوص الدينية والرسمية."
    },
    {
     "q": "لماذا يتطلب الاستخدام الأول تنزيل 22 ميغابايت؟",
     "a": "لأن النموذج شبكة عصبية حقيقية تُنزَّل مرة واحدة من الموقع، ويُتحقّق من سلامتها ببصمة SHA-256، ثم تُخزَّن في ذاكرة المتصفح لتعمل بسرعة ودون اتصال بعد ذلك."
    },
    {
     "q": "هل يُرسل نصي إلى خادم؟",
     "a": "لا. النموذج والنص يبقيان داخل المتصفح؛ لا يُرفع أي شيء ولا تصل الكلمات إلى هذا الموقع ولا إلى أي جهة أخرى."
    },
    {
     "q": "كيف أحذف التشكيل بدل إضافته؟",
     "a": "استخدم تبويب «إزالة التشكيل»: يحذف الحركات والتطويل، مع خيار توحيد الألف وتحويل الأرقام العربية الهندية إلى أرقام لاتينية."
    }
   ],
   "steps": [
    {
     "name": "الصق النص غير المشكّل",
     "text": "في تبويب «إضافة تشكيل»، اكتب النص أو الصقه."
    },
    {
     "name": "اضغط «إضافة تشكيل»",
     "text": "في المرة الأولى يُنزَّل النموذج (22 ميغابايت) مرة واحدة ويُخزَّن في المتصفح."
    },
    {
     "name": "راجع الناتج وانسخه",
     "text": "اقرأ النص المشكّل، عدّل أي كلمة إن لزم، ثم انسخه."
    }
   ],
   "features": [
    "إضافة التشكيل بنموذج ذكي (خطأ يقارب 2%)",
    "إزالة التشكيل والتطويل والأرقام",
    "خيار توحيد الألف",
    "تنزيل النموذج مرة واحدة ثم العمل دون اتصال",
    "يعمل داخل جهاز الزائر دون رفع",
    "نسخ بضغطة واحدة"
   ],
   "prose": "<h2>ما يفعله وضع «إضافة تشكيل»</h2><p>تُكتب العربية عادةً دون حركات، ويستنتج القارئ الحركات من السياق. هذا مقبول في العناوين، لكنه مشكلة في كتب الأطفال والقواميس والترجمات والنصوص التي ستُقرأ آليًا. وضع «إضافة تشكيل» يقوم بهذا العمل: تلصق نصًا عاديًا، فيقرأ نموذج حرفي الجملة المحيطة بكل حرف ويتوقّع الحركة المناسبة له: فتحة أو ضمة أو كسرة أو سكون أو شدة أو تنوينًا.</p><h2>الدقة في الاستخدام العملي</h2><p>في الجمل العادية تبدو النتيجة صحيحة في معظم الكلمات، مثل «الكتاب» و«المدرسة» و«في». تتركّز الأخطاء في ثلاثة مواضع: أسماء الأعلام الأجنبية، والكلمات العامية التي لم يرها النموذج كثيرًا، والكلمات التي تتغيّر حركتها بتغيّر المعنى. تعامل مع الناتج كمسودة ممتازة، وراجعه قبل النشر خاصةً في النصوص الدينية.</p><h2>الخصوصية والسرعة</h2><p>أدوات التشكيل عادةً تعمل على خوادم، أي أن نصك يذهب إلى جهاز شخص آخر. هنا يُنزَّل النموذج إلى متصفحك: ملف واحد يُفحص ببصمة SHA-256، يُخزَّن محليًا، ويُنفَّذ عبر WebAssembly على معالج جهازك. لا يُرسَل ما تكتبه، ويعمل الموقع دون اتصال بعد التحميل الأول.</p><h2>متى تضيف التشكيل ومتى تزيله</h2><ul><li><strong>أضفه</strong> في مواد الأطفال، والقراءة المساعدة، والقواميس، والشعر، والعناوين الفرعية التي ستُقرأ صوتيًا.</li><li><strong>أزله</strong> قبل الفهرسة في محركات البحث وبناء عناوين URL والوسوم ومقارنة النصوص: «مُحَمَّد» و«محمد» نصّان مختلفان للحاسوب.</li></ul><p>حذف الحركات غير قابل للاسترجاع، فاحتفظ بنسخة مشكّلة إن كنت قد تحتاجها.</p>",
   "others": [
    {
     "href": "/tools/name-generator/",
     "label": "مولّد الأسماء المزخرفة"
    },
    {
     "href": "/play/word-game/",
     "label": "لعبة كلمة اليوم"
    },
    {
     "href": "/tools/",
     "label": "كل الأدوات"
    }
   ]
  },
  "fr": {
   "title": "Tashkeel arabe : ajouter ou retirer les voyelles d’un texte arabe",
   "description": "Ajoutez le tashkeel (harakat) à un texte arabe grâce à un modèle qui tourne dans votre navigateur, ou retirez tashkeel et tatweel. Gratuit, sans envoi, fonctionne hors ligne.",
   "h1": "Tashkeel arabe",
   "lede": "Ajoutez les harakat à un texte arabe non vocalisé grâce à un modèle qui tourne sur votre appareil, ou retirez tashkeel et tatweel pour nettoyer un texte. Aucun envoi vers un serveur.",
   "appName": "Tashkeel arabe",
   "badge": "Dans votre navigateur · sans envoi · sans compte",
   "homeLabel": "Accueil",
   "toolsLabel": "Outils",
   "faqTitle": "Questions fréquentes",
   "moreLabel": "Autres outils",
   "faqs": [
    {
     "q": "Comment ajouter le tashkeel à un texte arabe ?",
     "a": "Ouvrez l’onglet « Ajouter le tashkeel », collez le texte non vocalisé et appuyez sur le bouton. Un petit modèle (22 Mo) tourne sur votre appareil et place fatha, damma, kasra, sukun, shadda et tanwin."
    },
    {
     "q": "Le tashkeel automatique est-il fiable ?",
     "a": "Le taux d’erreur est d’environ 2 % sur l’arabe standard moderne : élevé pour un outil automatique, mais pas parfait pour les noms propres et les mots rares. Relisez le résultat avant de publier, surtout pour un texte religieux ou officiel."
    },
    {
     "q": "Pourquoi un téléchargement de 22 Mo la première fois ?",
     "a": "Le modèle est un vrai réseau de neurones, téléchargé une fois, vérifié par empreinte SHA-256, puis gardé dans le cache du navigateur ; il fonctionne ensuite hors ligne."
    },
    {
     "q": "Mon texte est-il envoyé quelque part ?",
     "a": "Non. Le modèle et le texte restent dans le navigateur : rien n’est téléversé."
    },
    {
     "q": "Et pour retirer le tashkeel ?",
     "a": "L’onglet « Retirer le tashkeel » supprime les harakat et le tatweel, normalise éventuellement les alif et convertit les chiffres arabes."
    }
   ],
   "steps": [
    {
     "name": "Collez le texte arabe non vocalisé",
     "text": "Dans l’onglet « Ajouter le tashkeel »."
    },
    {
     "name": "Appuyez sur le bouton",
     "text": "La première fois, le modèle de 22 Mo est téléchargé une fois puis mis en cache."
    },
    {
     "name": "Relisez et copiez",
     "text": "Ajustez un mot si besoin, puis copiez le résultat."
    }
   ],
   "features": [
    "Ajout du tashkeel par un modèle (≈ 2 % d’erreur)",
    "Retrait du tashkeel, du tatweel et des chiffres",
    "Option de normalisation des alif",
    "Modèle téléchargé une seule fois puis hors ligne",
    "Traite sur l’appareil du visiteur",
    "Copie en un clic"
   ],
   "prose": "<h2>Ce que fait le mode « Ajouter le tashkeel »</h2><p>L’arabe s’écrit normalement sans les voyelles courtes, que le lecteur déduit du contexte. C’est acceptable dans un titre, mais pas dans un livre pour enfants, un dictionnaire, un sous-titre ou un texte lu par une machine. L’onglet « Ajouter le tashkeel » automatise ce travail : vous collez un texte simple, un modèle caractère par caractère examine la phrase autour de chaque lettre et prédit la voyelle ou la marque à placer.</p><h2>La précision en pratique</h2><p>Sur des phrases ordinaires le résultat est juste presque partout : الكتاب، المدرسة، في sont entièrement vocalisés. Les erreurs se concentrent sur les noms propres étrangers, les mots dialectaux et les homographes où même un lecteur natif a besoin du sens. Considérez le résultat comme un excellent brouillon, à relire avant publication.</p><h2>Confidentialité et rapidité</h2><p>Les outils de vocalisation tournent d’habitude sur un serveur : votre texte part chez quelqu’un d’autre. Ici le modèle est expédié au navigateur : un fichier vérifié par empreinte SHA-256, mis en cache, exécuté en WebAssembly sur votre processeur, sans envoyer un seul octet de ce que vous tapez.</p><h2>Quand ajouter, quand retirer</h2><ul><li><strong>Ajoutez</strong> pour du matériel pédagogique, des aides à la lecture, des dictionnaires, de la poésie, des sous-titres lus à voix haute.</li><li><strong>Retirez</strong> avant d’indexer, pour les URL, les hashtags et les comparaisons : مُحَمَّد et محمد sont deux chaînes différentes pour un ordinateur.</li></ul>",
   "others": [
    {
     "href": "/tools/name-generator/",
     "label": "Générateur de noms décorés"
    },
    {
     "href": "/play/word-game/",
     "label": "Jeu de mot du jour"
    },
    {
     "href": "/tools/",
     "label": "Tous les outils"
    }
   ]
  }
 },
 "name-generator": {
  "ar": {
   "title": "أسماء مزخرفة للبلغارية والروسية — 22 نمطًا جاهزًا للنسخ",
   "description": "زيّن اسمك البلغاري أو الروسي بـ22 نمطًا: زهور ونجوم وأقواس ومسافات ونسخة تُشبه الحروف اللاتينية. انسخ الاسم المزخرف بضغطة واحدة، دون رفع.",
   "h1": "مولّد الأسماء المزخرفة (البلغارية والروسية)",
   "lede": "اكتب اسمك بالحروف السيريلية واحصل على 22 نمطًا مزخرفًا جاهزًا للنسخ إلى تيك توك وديسكورد والألعاب: زهور ونجوم وأقواس ومسافات، ونسخة تُشبه الحروف اللاتينية.",
   "appName": "مولّد الأسماء المزخرفة",
   "badge": "يعمل في متصفحك · بلا رفع · بلا حساب",
   "homeLabel": "الرئيسية",
   "toolsLabel": "الأدوات",
   "faqTitle": "أسئلة شائعة",
   "moreLabel": "أدوات أخرى",
   "faqs": [
    {
     "q": "كيف أصنع اسمًا مزخرفًا للعبة أو إنستغرام؟",
     "a": "افتح المولّد، اكتب الاسم بحروف سيريلية، وانسخ أي نمط من الأنماط الـ22. تستطيع اختيار تبويب البلغارية أو الروسية للحصول على أمثلة أسماء محلية؛ الأنماط نفسها في اللغتين."
    },
    {
     "q": "ما هي «النسخة اللاتينية»؟",
     "a": "اثنا عشر حرفًا سيريليًا تشبه تمامًا حروفًا لاتينية مثل А В Е К М Н О Р С Т Х У. تستبدلها النسخة بحروف لاتينية، فيبدو الاسم كما هو لكنه مكتوب بحروف مختلفة، وهو مفيد عندما يقول التطبيق إن الاسم محجوز."
    },
    {
     "q": "لماذا يظهر رمز على شكل مربع في جهازي؟",
     "a": "الرموز المزخرفة من نطاقات يونيكود لا تحتوي عليها كل الخطوط. الهواتف والمتصفحات الحديثة تعرضها، بينما قد تُظهر خطوط ويندوز القديمة مربعًا فارغًا للأقواس الغريبة."
    },
    {
     "q": "هل يُرسل اسمي إلى خادم؟",
     "a": "لا. المولّد شيفرة صغيرة داخل الصفحة، ويبقى النص في متصفحك."
    }
   ],
   "steps": [
    {
     "name": "اختر اللغة (بلغارية أو روسية)",
     "text": "للحصول على أمثلة أسماء محلية؛ الأنماط نفسها في اللغتين."
    },
    {
     "name": "اكتب الاسم",
     "text": "بالحروف السيريلية أو اللاتينية؛ تظهر جميع الأنماط فورًا."
    },
    {
     "name": "انسخ النمط الذي يعجبك",
     "text": "لكل نمط زر نسخ، وزر «نسخ الكل» ينسخ القائمة كاملة."
    }
   ],
   "features": [
    "22 نمطًا للبلغارية والروسية",
    "زهور ونجوم وأقواس ومسافات",
    "نسخة تشبه الحروف اللاتينية",
    "حفظ حالة الأحرف",
    "نسخ فردي أو نسخ الكل",
    "بلا رفع أو حساب"
   ],
   "prose": "<h2>ما هي هذه الأنماط فعلًا</h2><p>ليس في الأمر سحر ولا خطوط خاصة: يونيكود لا تحتوي «خطًا مزخرفًا» للحروف السيريلية كما تفعل مع اللاتينية. ما يسمّيه الناس أسماء مزخرفة هو حروف سيريلية عادية مع حيلتين: إحاطة الاسم برموز من نطاقات أخرى مثل ✿ و❀ و✧ و★ و♡ و꧁꧂، أو فصل الحروف بمسافات ونقاط.</p><h2>الحروف المتشابهة بين السيريلية واللاتينية</h2><p>هناك اثنا عشر حرفًا سيريليًا كبيرًا له شكل مطابق في اللاتينية. استبدالها يبقي الشكل ظاهرًا لكنه يغيّر النص المخزّن، ولذلك تعتبر المنصات «Анна» المكتوبة بحرف А سيريلي اسمًا مختلفًا عن «Анна» بحرف لاتيني. استخدم «النسخة اللاتينية» لاسمك الخاص، لا لتقليد أسماء الآخرين.</p><h2>أي نمط يناسب أي منصة</h2><p>لأقصى توافق استخدم المسافات والنقاط والنجوم؛ فهي تُرسم على كل جهاز. نمطا الزهور والأقواس جيدان على الهواتف والمتصفحات الحديثة، أما الأقواس الثقيلة (꧁꧂ و༺༻) فهي الأجمل وقد تتحوّل إلى مربعات على الخطوط القديمة. إن رفضت المنصة اسمًا، جرّب نمطًا أبسط.</p><h2>البلغارية والروسية</h2><p>التبويبان يختلفان فقط في أمثلة الأسماء واللغة المعروضة؛ والحروف نفسها تقريبًا. الأسماء المكتوبة باللاتينية تمرّ كما هي، فيمكنك تزيينها أيضًا.</p>",
   "others": [
    {
     "href": "/tools/fancy-text/",
     "label": "مولّد النصوص المزخرفة"
    },
    {
     "href": "/tools/arabic-tashkeel/",
     "label": "أداة التشكيل العربي"
    },
    {
     "href": "/tools/",
     "label": "كل الأدوات"
    }
   ]
  },
  "fr": {
   "title": "Noms décorés (bulgare et russe) — 22 styles à copier",
   "description": "Décorez un nom bulgare ou russe en 22 styles : fleurs, étoiles, crochets, espaces et variante à l’aspect latin. Copiez en un clic, rien n’est envoyé.",
   "h1": "Générateur de noms décorés (bulgare et russe)",
   "lede": "Tapez un nom en cyrillique et obtenez 22 styles décorés prêts à coller sur TikTok, Discord ou un jeu : fleurs, étoiles, crochets, espacés, et une variante qui imite les lettres latines.",
   "appName": "Générateur de noms décorés",
   "badge": "Dans votre navigateur · sans envoi · sans compte",
   "homeLabel": "Accueil",
   "toolsLabel": "Outils",
   "faqTitle": "Questions fréquentes",
   "moreLabel": "Autres outils",
   "faqs": [
    {
     "q": "Comment créer un nom décoré pour un jeu ou Instagram ?",
     "a": "Ouvrez le générateur, tapez le nom en cyrillique et copiez l’un des 22 styles. Les onglets bulgare et russe changent seulement les exemples de prénoms ; les styles sont les mêmes."
    },
    {
     "q": "Qu’est-ce que la variante « aspect latin » ?",
     "a": "Douze lettres cyrilliques ressemblent exactement à des lettres latines (А В Е К М Н О Р С Т Х У). La variante les remplace par les latines : le nom paraît identique mais le texte stocké diffère, utile quand un pseudo est déjà pris."
    },
    {
     "q": "Pourquoi un symbole s’affiche en carré ?",
     "a": "Les symboles décoratifs viennent de blocs Unicode que tous les polices ne couvrent pas. Les téléphones et navigateurs récents les affichent ; d’anciennes polices Windows montrent un carré vide."
    },
    {
     "q": "Mon nom est-il envoyé à un serveur ?",
     "a": "Non. Le générateur est un petit script dans la page ; le texte reste dans le navigateur."
    }
   ],
   "steps": [
    {
     "name": "Choisissez la langue",
     "text": "Onglet bulgare ou russe pour des exemples de prénoms locaux."
    },
    {
     "name": "Tapez le nom",
     "text": "En cyrillique ou en latin ; tous les styles s’affichent tout de suite."
    },
    {
     "name": "Copiez un style",
     "text": "Un bouton par style, plus « Tout copier »."
    }
   ],
   "features": [
    "22 styles pour le bulgare et le russe",
    "Fleurs, étoiles, crochets, espaces",
    "Variante à l’aspect latin",
    "Respecte les majuscules et minuscules",
    "Copie d’un style ou de tous",
    "Sans envoi ni compte"
   ],
   "prose": "<h2>Ce que sont vraiment ces styles</h2><p>Il n’y a pas de magie : Unicode ne propose pas de « police décorative » pour le cyrillique comme pour le latin. Ce qu’on appelle un nom décoré, ce sont des lettres cyrilliques ordinaires plus deux astuces : encadrer le nom de symboles venus d’autres blocs (✿ ❀ ✧ ★ ♡ ꧁꧂), ou écarter les lettres par des espaces et des points.</p><h2>Les lettres qui se ressemblent</h2><p>Douze capitales cyrilliques ont une jumelle latine exacte. Les remplacer garde l’apparence mais change le texte enregistré : c’est pourquoi une plateforme voit « Аnna » avec un А cyrillique comme un pseudo différent de « Anna » avec un A latin. Réservez la variante « aspect latin » à votre propre nom.</p><h2>Quel style pour quelle plateforme</h2><p>Pour la compatibilité maximale, choisissez les espaces, les points et les étoiles : tout le monde les affiche. Les styles fleurs et crochets passent bien sur les téléphones récents ; les crochets lourds (꧁꧂, ༺༻) sont les plus beaux mais les plus susceptibles de tomber en carrés sur d’anciennes polices.</p><h2>Bulgare et russe</h2><p>Les deux onglets ne diffèrent que par les exemples de prénoms ; l’alphabet est quasiment le même. Les noms en lettres latines passent inchangés.</p>",
   "others": [
    {
     "href": "/tools/fancy-text/",
     "label": "Générateur de texte stylé"
    },
    {
     "href": "/tools/arabic-tashkeel/",
     "label": "Tashkeel arabe"
    },
    {
     "href": "/tools/",
     "label": "Tous les outils"
    }
   ]
  }
 },
 "image-compressor": {
  "ar": {
   "title": "ضغط الصور إلى حجم محدد — JPG وPNG وWebP في متصفحك",
   "description": "قلّل حجم صورك إلى رقم محدد بالكيلوبايت أو اختر جودة، لعدة صور دفعة واحدة مع تنزيل ZIP. كل شيء داخل المتصفح، دون رفع الصور.",
   "h1": "ضاغط الصور",
   "lede": "اضغط صور JPG وPNG وWebP إلى حجم محدد بالكيلوبايت (100 كيلوبايت، 300 كيلوبايت…) أو حسب الجودة، لعدة صور معًا، مع تنزيل ZIP. لا تُرفع أي صورة.",
   "appName": "ضاغط الصور",
   "badge": "يعمل في متصفحك · بلا رفع · بلا حساب",
   "homeLabel": "الرئيسية",
   "toolsLabel": "الأدوات",
   "faqTitle": "أسئلة شائعة",
   "moreLabel": "أدوات أخرى",
   "faqs": [
    {
     "q": "كيف أضغط صورة إلى 200 كيلوبايت مثلًا؟",
     "a": "اختر وضع «حجم مستهدف»، اكتب 200، أضف الصورة، ثم اضغط زر الضغط. تخفض الأداة الجودة تدريجيًا حتى يصبح الملف تحت الحجم المطلوب."
    },
    {
     "q": "لماذا ملف PNG أكبر من JPG؟",
     "a": "PNG تنسيق بلا فقدان يحفظ كل بكسل كما هو، لذلك يكون كبيرًا جدًا في الصور الفوتوغرافية. للصور اختر JPG أو WebP، وللشعارات ولقطات الشاشة ذات النص الحاد ابقَ على PNG."
    },
    {
     "q": "هل تُرفع صوري إلى خادم؟",
     "a": "لا. تُقرأ الصور من قرصك وتُعالج داخل الصفحة عبر Canvas ثم تُنزَّل النتيجة من جهازك؛ لا يوجد خادم يستقبل صورك."
    },
    {
     "q": "ما أفضل جودة للحفاظ على مظهر جيد؟",
     "a": "بين 70 و82 في معظم الصور، ويناسب 60–70 الصور المصغّرة. في نموذج يطلب حجمًا محددًا، قلّل الأبعاد أولًا ثم الجودة."
    }
   ],
   "steps": [
    {
     "name": "أضف الصور",
     "text": "اسحب الصور أو اخترها؛ تظهر في قائمة المعالجة."
    },
    {
     "name": "اختر الحجم أو الجودة",
     "text": "اكتب حجمًا مستهدفًا بالكيلوبايت أو حرّك منزلق الجودة."
    },
    {
     "name": "اضغط ونزّل",
     "text": "تُعالج كل صورة داخل المتصفح، وتُنزَّل كملف واحد أو في ZIP."
    }
   ],
   "features": [
    "وضع حجم مستهدف بالكيلوبايت",
    "وضع جودة يدوي",
    "قائمة معالجة لعدة صور",
    "تنزيل ملف أو ZIP",
    "يعمل دون اتصال",
    "بلا رفع أو حساب"
   ],
   "prose": "<h2>حجم محدد أم جودة: أي وضع تستخدم</h2><p>مشكلتان تُسمّيان «ضغطًا». الأولى صارمة: نموذج طلب يقول 500 كيلوبايت والحد الأقصى الأول على صورة 4 ميغابايت، فتحتاج ملفًا تحت رقم معيّن؛ وهذا عمل الوضع «حجم مستهدف». الثانية مرنة: تريد صورة أخف دون حكم على البايتات، فاستخدم وضع الجودة (70–82 للويب).</p><h2>كيف يضغط JPEG وWebP</h2><p>JPEG يقسّم الصورة إلى مربعات 8×8 ويتخلّص من التفاصيل التي لا تلاحظها العين، فتظهر التكتلات حول الحواف عند الضغط الشديد. WebP يستخدم التنبؤ نفسه بكتل أكبر ويوفّر عادةً 20–30% بحجم أصغر، ويدعم الشفافية. PNG بلا فقدان، فهو للشعارات ولقطات الشاشة لا لصور الكاميرا.</p><h2>لا تعيد الضغط أكثر من مرة</h2><p>كل حفظ جديد لـJPEG يفقد تفاصيل أكثر. ابدأ دائمًا من الأصل: صغّر أولًا ثم اضغط، ولا تضغط صورةً مضغوطة مسبقًا؛ فقد يزيد الحجم بدل أن ينقص.</p><h2>إعدادات مناسبة لكل غرض</h2><ul><li><strong>بريد أو نموذج رفع:</strong> 200–500 كيلوبايت، والضلع الأطول 1600–2000 بكسل.</li><li><strong>صورة رئيسية لصفحة:</strong> 1200–1600 بكسل عرضًا، 100–250 كيلوبايت.</li><li><strong>صورة شخصية:</strong> 400–800 بكسل، 30–80 كيلوبايت.</li><li><strong>طبع أو أرشيف:</strong> دون ضغط.</li></ul>",
   "others": [
    {
     "href": "/tools/image-to-pdf/",
     "label": "تحويل الصور إلى PDF"
    },
    {
     "href": "/tools/image-resizer/",
     "label": "تغيير مقاس الصور"
    },
    {
     "href": "/tools/",
     "label": "كل الأدوات"
    }
   ]
  },
  "fr": {
   "title": "Compresseur d’images — réduire à un poids en Ko (JPG, PNG, WebP)",
   "description": "Réduisez une photo à un poids précis en kilooctets ou choisissez une qualité, en lot avec un ZIP. Tout se passe dans le navigateur, aucune image n’est envoyée.",
   "h1": "Compresseur d’images",
   "lede": "Réduisez vos JPG, PNG et WebP à un poids en kilooctets (100 Ko, 200 Ko…) ou selon une qualité, en lot avec téléchargement ZIP. Aucune image ne quitte votre appareil.",
   "appName": "Compresseur d’images",
   "badge": "Dans votre navigateur · sans envoi · sans compte",
   "homeLabel": "Accueil",
   "toolsLabel": "Outils",
   "faqTitle": "Questions fréquentes",
   "moreLabel": "Autres outils",
   "faqs": [
    {
     "q": "Comment compresser une image à 200 Ko ?",
     "a": "Choisissez le mode « poids cible », tapez 200, ajoutez l’image puis lancez. L’outil baisse la qualité progressivement jusqu’à passer sous la limite."
    },
    {
     "q": "Pourquoi un PNG est-il plus lourd qu’un JPG ?",
     "a": "Le PNG est sans perte : il garde chaque pixel tel quel, donc il est énorme pour une photo. Pour les photos, préférez JPG ou WebP ; pour les logos et captures avec texte net, gardez PNG."
    },
    {
     "q": "Mes images sont-elles envoyées ?",
     "a": "Non. Les fichiers sont lus sur votre disque, traités dans la page via Canvas et le résultat est téléchargé depuis votre appareil."
    },
    {
     "q": "Quelle qualité choisir ?",
     "a": "70 à 82 convient à la plupart des photos en ligne, 60–70 pour les vignettes. Pour un formulaire qui impose une taille, réduisez d’abord les dimensions."
    }
   ],
   "steps": [
    {
     "name": "Ajoutez les images",
     "text": "Glissez-les ou sélectionnez-les ; elles rejoignent la file."
    },
    {
     "name": "Choisissez poids ou qualité",
     "text": "Un poids cible en Ko, ou le curseur de qualité."
    },
    {
     "name": "Compressez et téléchargez",
     "text": "Traitement local, fichier unique ou ZIP."
    }
   ],
   "features": [
    "Mode poids cible en kilooctets",
    "Mode qualité manuel",
    "File d’attente par lot",
    "Téléchargement fichier ou ZIP",
    "Fonctionne hors ligne",
    "Sans envoi ni compte"
   ],
   "prose": "<h2>Poids cible ou qualité : quel mode choisir</h2><p>Deux problèmes portent le nom de compression. Le premier est strict : un formulaire exige 500 Ko et la photo pèse 4 Mo. Le mode « poids cible » cherche la qualité maximale qui tient sous la limite. Le second est souple : vous voulez une image plus légère sans compter les octets ; utilisez alors la qualité (70–82 pour le web).</p><h2>Comment JPEG et WebP compressent</h2><p>JPEG découpe l’image en blocs de 8×8 et abandonne les détails les moins visibles ; compressé fort, il montre des blocs sur les contours. WebP fait de même sur des blocs plus grands et gagne souvent 20 à 30 %, avec la transparence en plus. PNG est sans perte : idéal pour logos et captures, mauvais choix pour une photo de 12 mégapixels.</p><h2>Ne compressez qu’une fois, depuis l’original</h2><p>Chaque nouvel enregistrement JPEG perd des détails. Partez toujours de l’image d’origine : redimensionnez, puis compressez une seule fois.</p><h2>Réglages utiles selon l’usage</h2><ul><li><strong>E-mail ou formulaire :</strong> 200–500 Ko, grand côté 1600–2000 px.</li><li><strong>Image d’article :</strong> 1200–1600 px de large, 100–250 Ko.</li><li><strong>Photo de profil :</strong> 400–800 px, 30–80 Ko.</li><li><strong>Impression ou archive :</strong> ne compressez pas.</li></ul>",
   "others": [
    {
     "href": "/tools/image-to-pdf/",
     "label": "Images en PDF"
    },
    {
     "href": "/tools/image-resizer/",
     "label": "Redimensionner une image"
    },
    {
     "href": "/tools/",
     "label": "Tous les outils"
    }
   ]
  }
 },
 "image-to-pdf": {
  "ar": {
   "title": "تحويل الصور إلى PDF — اجمع JPG وPNG في ملف واحد داخل المتصفح",
   "description": "حوّل صور JPG وPNG وWebP إلى ملف PDF واحد: أعد ترتيب الصفحات، اختر A4 أو حجم الصورة، واضبط الهوامش. يُبنى الملف داخل متصفحك دون رفع المستندات.",
   "h1": "تحويل الصور إلى PDF",
   "lede": "اجمع عدة صور في ملف PDF واحد: رتّب الصفحات، اختر A4 أو حجم الصورة أو Letter، واضبط الهامش. تُبنى الصفحات في متصفحك ولا يُرفع أي شيء.",
   "appName": "تحويل الصور إلى PDF",
   "badge": "يعمل في متصفحك · بلا رفع · بلا حساب",
   "homeLabel": "الرئيسية",
   "toolsLabel": "الأدوات",
   "faqTitle": "أسئلة شائعة",
   "moreLabel": "أدوات أخرى",
   "faqs": [
    {
     "q": "كيف أحوّل صور JPG أو PNG إلى PDF؟",
     "a": "أضف الصور (JPG أو PNG أو WebP) إلى المربع، رتّبها بالأسهم، اختر مقاس الصفحة ثم اضغط «إنشاء PDF». تصبح الصور صفحات بالترتيب نفسه، ويُبنى الملف داخل متصفحك باستخدام pdf-lib."
    },
    {
     "q": "ما مقاسات الصفحات المتاحة؟",
     "a": "حسب الصورة (كل صفحة تأخذ نسب الصورة)، A4 طويل، A4 أفقي، وLetter الأمريكي. في A4 وLetter تُقاس الصورة لتناسب داخل الهوامش وتُوسَّط، فلا يُقطع ولا يُمدّ شيء."
    },
    {
     "q": "هل تنخفض جودة الصورة؟",
     "a": "صور JPEG تُدمج كما هي دون إعادة ترميز، أما PNG وWebP فتُحوَّل أولًا إلى صورة صفحة وتصبح المناطق الشفافة بيضاء."
    },
    {
     "q": "هل تُرفع مستنداتي إلى خادم؟",
     "a": "لا. تُقرأ الملفات من القرص إلى تبويب المتصفح، ويُبنى الـPDF في الذاكرة ثم يُنزَّل من جهازك. لا يوجد إرسال، وهذا مهم لكشوف الحسابات وصور الهوية والعقود."
    }
   ],
   "steps": [
    {
     "name": "أضف الصور",
     "text": "اسحبها أو اخترها؛ تظهر بترتيبها مع صور مصغّرة وأزرار ↑ ↓ ×."
    },
    {
     "name": "اختر المقاس والهامش",
     "text": "حسب الصورة، A4 طولي أو أفقي، أو Letter؛ وهامش من 0 إلى 20 مم."
    },
    {
     "name": "أنشئ الـPDF",
     "text": "تُبنى الصفحات محليًا وتنزل باسم images.pdf."
    }
   ],
   "features": [
    "إدخال JPG وPNG وWebP",
    "ترتيب الصفحات وحذفها قبل التصدير",
    "A4 وA4 أفقي وLetter أو حسب الصورة",
    "هامش من 0 إلى 20 مم",
    "المعالجة كلها في المتصفح",
    "بلا رفع أو علامة مائية"
   ],
   "prose": "<h2>الصور ليست مستندًا… حتى تصبح كذلك</h2><p>عقدٌ موقَّع بالورق صُوِّر بالهاتف، وجهان لبطاقة هوية، استمارة مدرسية، لوح أبيض في اجتماع: الكاميرا تعطيك صورًا، والجهة التي ترسل إليها تطلب PDF. الحل المعتاد هو الطباعة إلى PDF أو موقع يطلب حسابًا. هذه الأداة تصنع الـPDF مباشرة من الصور، داخل المتصفح، دون إرسال أي شيء إلى خادم.</p><h2>المقاسات وما تفعله</h2><ul><li><strong>حسب الصورة:</strong> تأخذ كل صفحة نسب الصورة نفسها، مناسبة عندما تكون الصور هي كل المطلوب.</li><li><strong>A4 طولي أو أفقي:</strong> تُقاس الصورة لتناسب الصفحة مع الهامش وتُوسَّط، وهو ما تتوقّعه الدوائر والمكاتب.</li><li><strong>Letter:</strong> 8.5 × 11 بوصة للمؤسسات الأمريكية.</li></ul><p>الصورة لا تُمدّ ولا تُقطع؛ إن كانت أعرض من الصفحة يُستخدم العرض ويُترك فراغ فوق وتحت. والترتيب لك: انقل الصفحة أعلى أو أسفل بالأسهم، ويُبنى الملف بالترتيب الظاهر.</p><h2>JPEG يبقى JPEG</h2><p>صفحات JPEG تُدمج بلا إعادة ترميز، فلا تفقد جودة. أما لقطات PNG وملفات WebP فتحتاج رسمًا على Canvas أولًا، فتصبح المناطق الشفافة بيضاء. إن كبر الملف بعد ذلك، مرّره على أدوات ضغط الصور أو استخدم <a href=\"/tools/pdf-merge-split/\">أداة دمج وتقسيم PDF</a> لتقسيمه.</p><h2>الخصوصية</h2><p>جواز السفر الممسوح وكشف الحساب هما بالضبط ما يُرفع عادةً لأول نتيجة بحث «مجانية» ثم يبقى على خادم ليس لك. هنا تُقرأ الملفات بواجهة المتصفح File API وتُبنى في الذاكرة، ولا يوجد في الموقع أي مسار استقبال: إنه موقع ثابت. تعمل الصفحة دون اتصال بعد تحميلها.</p>",
   "others": [
    {
     "href": "/tools/pdf-merge-split/",
     "label": "دمج وتقسيم PDF"
    },
    {
     "href": "/tools/image-compressor/",
     "label": "ضاغط الصور"
    },
    {
     "href": "/tools/",
     "label": "كل الأدوات"
    }
   ]
  },
  "fr": {
   "title": "JPG en PDF — réunir plusieurs images en un seul PDF (navigateur)",
   "description": "Convertissez des images JPG, PNG et WebP en un PDF : réordonnez les pages, choisissez A4, Letter ou format image, réglez les marges. Tout se passe dans le navigateur, sans envoi.",
   "h1": "Images en PDF",
   "lede": "Réunissez des JPG, PNG et WebP en un PDF : réordonnez les pages, choisissez A4 (portrait ou paysage), Letter ou le format de l’image, et une marge. Assemblé dans le navigateur, rien n’est envoyé.",
   "appName": "Images en PDF",
   "badge": "Dans votre navigateur · sans envoi · sans compte",
   "homeLabel": "Accueil",
   "toolsLabel": "Outils",
   "faqTitle": "Questions fréquentes",
   "moreLabel": "Autres outils",
   "faqs": [
    {
     "q": "Comment transformer des images en PDF ?",
     "a": "Ajoutez vos images (JPG, PNG ou WebP), réordonnez-les avec les flèches, choisissez le format de page et appuyez sur « Créer le PDF ». Les images deviennent des pages dans l’ordre affiché, assemblées avec pdf-lib dans votre navigateur."
    },
    {
     "q": "Quels formats de page ?",
     "a": "Format de l’image (chaque page garde les proportions de la photo), A4 portrait, A4 paysage et Letter. En A4 et Letter l’image est mise à l’échelle pour tenir dans les marges puis centrée : rien n’est coupé ni étiré."
    },
    {
     "q": "La qualité baisse-t-elle ?",
     "a": "Les JPEG sont intégrés tels quels, sans ré-encodage. Les PNG et WebP sont d’abord dessinés sur un canevas, les zones transparentes devenant blanches."
    },
    {
     "q": "Mes documents sont-ils envoyés ?",
     "a": "Non. Les fichiers sont lus depuis le disque dans l’onglet, le PDF est construit en mémoire puis téléchargé depuis votre appareil. Aucun envoi : c’est un site statique."
    }
   ],
   "steps": [
    {
     "name": "Ajoutez les images",
     "text": "Glissez-les ou sélectionnez-les ; elles s’affichent avec vignette et boutons ↑ ↓ ×."
    },
    {
     "name": "Choisissez page et marge",
     "text": "Format image, A4 portrait/paysage ou Letter ; marge de 0 à 20 mm."
    },
    {
     "name": "Créez le PDF",
     "text": "Les pages sont assemblées localement et téléchargées sous images.pdf."
    }
   ],
   "features": [
    "Entrée JPG, PNG et WebP",
    "Réordonner ou supprimer les pages",
    "A4, A4 paysage, Letter ou format image",
    "Marge de 0 à 20 mm",
    "Traitement dans le navigateur",
    "Sans envoi ni filigrane"
   ],
   "prose": "<h2>Des photos qui doivent devenir un document</h2><p>Un contrat signé photographié, les deux faces d’une carte d’identité, un formulaire scolaire, un tableau blanc en réunion : l’appareil photo donne des images, mais le service destinataire réclame un PDF. La méthode habituelle est l’impression vers PDF ou un site qui exige un compte. Cet outil fabrique le PDF directement depuis les images, dans le navigateur, sans rien envoyer.</p><h2>Les formats de page</h2><ul><li><strong>Format de l’image :</strong> chaque page prend les proportions de la photo, idéal quand seules les images comptent.</li><li><strong>A4 portrait ou paysage :</strong> l’image est mise à l’échelle dans la marge et centrée, ce qu’attendent la plupart des administrations.</li><li><strong>Letter :</strong> 8,5 × 11 pouces pour les organismes américains.</li></ul><p>L’image n’est jamais étirée ni coupée. L’ordre est le vôtre : les flèches déplacent une page et le PDF suit l’ordre affiché.</p><h2>Le JPEG reste du JPEG</h2><p>Les pages JPEG sont intégrées sans ré-encodage : la qualité est intacte. Les captures PNG et les WebP doivent d’abord être dessinées, la transparence devenant blanche. Si le PDF est trop lourd pour un e-mail, passez les images à la <a href=\"/tools/image-compressor/\">compression d’images</a> d’abord.</p><h2>Confidentialité</h2><p>Un passeport scanné ou un relevé bancaire sont exactement ce qu’on téléverse sur le premier convertisseur « gratuit » venu. Ici les fichiers sont lus par l’API File du navigateur, assemblés en mémoire avec pdf-lib, et téléchargés depuis un blob local : aucun point d’entrée serveur n’existe. La page fonctionne hors ligne une fois chargée.</p>",
   "others": [
    {
     "href": "/tools/pdf-merge-split/",
     "label": "Fusionner et diviser un PDF"
    },
    {
     "href": "/tools/image-compressor/",
     "label": "Compresseur d’images"
    },
    {
     "href": "/tools/",
     "label": "Tous les outils"
    }
   ]
  }
 },
 "fancy-text": {
  "ar": {
   "title": "نصوص مزخرفة — 25 خطًا بترميز يونيكود للبايو والأسماء",
   "description": "حوّل النص العادي إلى نص مزخرف: عريض، مائل، خط يد، فراكتر، أحادي المسافة، دائري، حروف صغيرة، مقلوب، زالغو والمزيد. انسخ نمطًا أو الكل. مجاني ويعمل في المتصفح.",
   "h1": "مولّد النصوص المزخرفة",
   "lede": "حوّل أي اسم أو عبارة بالإنجليزية إلى 25 نمطًا مزخرفًا — عريض، مائل، خط يد، فراكتر، دوائر، حروف صغيرة، مقلوب، زالغو وغيرها — للصق في البايو والأسماء والتعليقات.",
   "appName": "مولّد النصوص المزخرفة",
   "badge": "يعمل في متصفحك · بلا رفع · بلا حساب",
   "homeLabel": "الرئيسية",
   "toolsLabel": "الأدوات",
   "faqTitle": "أسئلة شائعة",
   "moreLabel": "أدوات أخرى",
   "faqs": [
    {
     "q": "كيف أحصل على نص مزخرف لملفي الشخصي؟",
     "a": "اكتب اسمك أو عبارتك ثم انسخ أي نمط من الأنماط الـ25. كل نمط نصّ عادي بترميز يونيكود — بلا صورة أو تطبيق أو خط تحتاج تثبيته — فيُلصق في إنستغرام وتيك توك وديسكورد وX وتلغرام والواتساب وملفات الألعاب."
    },
    {
     "q": "لماذا تظهر بعض الأنماط مربعات؟",
     "a": "الأنماط تستعمل حروف يونيكود الرياضية التي لا تغطيها كل الخطوط أو التطبيقات القديمة. الهواتف والمتصفحات الحديثة تعرضها، لكن بعض خطوط ويندوز والطرفيات تظهر مربعًا فارغًا للأنماط النادرة."
    },
    {
     "q": "هل تؤثر النصوص المزخرفة على البحث عني؟",
     "a": "نعم وهذا مهم: محركات البحث وبحث المنصات لا تجد «𝓜𝓻 𝓢𝓪𝓵𝓲𝓱» إن كتب أحدهم «Mr Salih». استخدم المزخرف للعرض فقط، واحتفظ بالاسم العادي حيث يهم الظهور والذكر."
    },
    {
     "q": "هل يُرسل النص إلى خادم؟",
     "a": "لا. الأنماط جداول حروف تُطبَّق داخل الصفحة، ولا يترك النص متصفحك."
    }
   ],
   "steps": [
    {
     "name": "اكتب نصك",
     "text": "حروف وأرقام ومسافات؛ تتحدّث القائمة فورًا."
    },
    {
     "name": "اختر نمطًا",
     "text": "25 شكلًا: عريض، مائل، خط يد، فراكتر، دائري، حروف صغيرة، مقلوب، زالغو والمزيد."
    },
    {
     "name": "انسخ واحدًا أو الكل",
     "text": "لكل نمط زر نسخ، وزر «نسخ الكل» يعطيك كل الأنماط في سطور."
    }
   ],
   "features": [
    "25 نمطًا من نص واحد",
    "عريض ومائل وخط يد وفراكتر وأحادي المسافة",
    "دائري وممتلئ وعرض كامل",
    "حروف صغيرة وأسفلية وعلوية",
    "مقلوب ومعكوس ومشطوب وزالغو",
    "نسخ فردي أو كلي، بلا رفع"
   ],
   "prose": "<h2>كيف يعمل «النص المزخرف»؟ ليس خطًا</h2><p>عندما ترى اسمًا مثل 𝓜𝓻 𝓢𝓪𝓵𝓲𝓱 فليس هناك خط مُثبَّت ولا صورة. يونيكود — المعيار الذي يعطي رقمًا لكل حرف — يحتوي مجموعات كاملة من الحروف الشبيهة للرياضيات: عريض ومائل وخط يد وفراكتر وأحادي المسافة وعريض مزدوج، لكل منها 26 حرفًا كبيرًا وصغيرًا وأرقام. عمل المولّد أن يستبدل حروفك اللاتينية بالرموز المقابلة لها في تلك المجموعات. ولأن النتيجة نصّ عادي فإنها تُلصق في أي حقل يقبل يونيكود.</p><h2>الأنماط</h2><ul><li><strong>جدّية ومقروءة:</strong> عريض، مائل، مائل عريض، عريض بلا زوائد، أحادي المسافة، عرض كامل.</li><li><strong>تزيينية:</strong> خط يد، خط يد عريض، فراكتر، فراكتر عريض، عريض مزدوج، دوائر.</li><li><strong>حيل طباعية:</strong> حروف صغيرة، علوية، سفلية.</li><li><strong>للعب:</strong> مقلوب، معكوس، مشطوب، بمسافات، زالغو.</li></ul><h2>البحث والظهور</h2><p>المزخرف حيلة عرض ولها ثمن: لا يمكن البحث عنه. اسم «𝓜𝓻 𝓢𝓪𝓵𝓲𝓱» لا يطابق البحث عن «Mr Salih»، ولا يسهل ذكره بـ@، وقد يقرأه قارئ الشاشة بشكل غريب. استخدمه للاسم الظاهر، وأبقِ النسخة العادية في المعرّف والعنوان والبريد.</p><h2>لماذا تظهر مربعات؟</h2><p>العرض يعتمد على خطوط الجهاز. الهواتف الحديثة تغطي النطاقات الرياضية، أما طرفيات ويندوز القديمة أو خطوط الألعاب فربما لا. للحصول على أقصى توافق استخدم العريض والمائل وأحادي المسافة والدوائر وعرض كامل.</p>",
   "others": [
    {
     "href": "/tools/name-generator/",
     "label": "مولّد الأسماء المزخرفة"
    },
    {
     "href": "/tools/case-converter/",
     "label": "تحويل حالة الأحرف"
    },
    {
     "href": "/tools/",
     "label": "كل الأدوات"
    }
   ]
  },
  "fr": {
   "title": "Générateur de texte stylé — 25 styles Unicode pour bio et pseudo",
   "description": "Transformez un texte en 25 styles Unicode : gras, italique, script, fraktur, monospace, cerclé, petites capitales, à l’envers, zalgo et plus. Copiez un style ou tous. Gratuit, dans le navigateur.",
   "h1": "Générateur de texte stylé",
   "lede": "Transformez un nom ou une phrase en 25 styles décoratifs — gras, italique, script, fraktur, monospace, cerclé, petites capitales, à l’envers, zalgo… — à coller dans une bio, un pseudo ou une légende.",
   "appName": "Générateur de texte stylé",
   "badge": "Dans votre navigateur · sans envoi · sans compte",
   "homeLabel": "Accueil",
   "toolsLabel": "Outils",
   "faqTitle": "Questions fréquentes",
   "moreLabel": "Autres outils",
   "faqs": [
    {
     "q": "Comment obtenir un texte stylé pour ma bio ?",
     "a": "Tapez votre nom ou votre phrase puis copiez l’un des 25 styles. Chaque style est du texte Unicode simple, sans image ni application : il se colle dans Instagram, TikTok, Discord, X, Telegram et les profils de jeux."
    },
    {
     "q": "Pourquoi certains styles s’affichent en carrés ?",
     "a": "Les styles utilisent les caractères « alphanumériques mathématiques » d’Unicode, que toutes les polices ne couvrent pas. Téléphones et navigateurs récents les affichent ; d’anciennes polices Windows montrent un carré vide pour les plus rares."
    },
    {
     "q": "Le texte stylé nuit-il à la recherche de mon nom ?",
     "a": "Oui, et c’est important : les moteurs et la recherche des plateformes ne trouvent pas « 𝓜𝓻 𝓢𝓪𝓵𝓲𝓱 » si quelqu’un tape « Mr Salih ». Gardez le style pour l’affichage et le nom normal partout où la recherche et les mentions comptent."
    },
    {
     "q": "Le texte est-il envoyé à un serveur ?",
     "a": "Non. Les styles sont des tables de caractères appliquées par un script dans la page ; le texte reste dans le navigateur."
    }
   ],
   "steps": [
    {
     "name": "Tapez votre texte",
     "text": "Lettres, chiffres, espaces et ponctuation ; la liste se met à jour aussitôt."
    },
    {
     "name": "Choisissez un style",
     "text": "25 styles : gras, italique, script, fraktur, cerclé, petites capitales, à l’envers, zalgo…"
    },
    {
     "name": "Copiez-en un ou tous",
     "text": "Un bouton par style, plus « Tout copier »."
    }
   ],
   "features": [
    "25 styles à partir d’un seul texte",
    "Gras, italique, script, fraktur, monospace",
    "Cerclé, cerclé plein, pleine largeur",
    "Petites capitales, exposant, indice",
    "À l’envers, miroir, barré, zalgo",
    "Copie d’un style ou de tous, sans envoi"
   ],
   "prose": "<h2>Ce n’est pas une police</h2><p>Quand vous voyez 𝓜𝓻 𝓢𝓪𝓵𝓲𝓱, aucune police n’a été installée et aucune image n’a été créée. Unicode — le standard qui attribue un numéro à chaque caractère — contient des alphabets de remplacement pour les mathématiques : gras, italique, script, fraktur, monospace, double trait, chacun avec 26 capitales, 26 minuscules et des chiffres. Le générateur remplace simplement vos lettres latines par les caractères correspondants. Le résultat étant du texte ordinaire, il se colle dans presque tous les champs.</p><h2>Les styles disponibles</h2><ul><li><strong>Sobres :</strong> gras, italique, gras italique, sans-serif gras, monospace, pleine largeur.</li><li><strong>Décoratifs :</strong> script, script gras, fraktur, fraktur gras, double trait, cerclé et cerclé plein.</li><li><strong>Astuces :</strong> petites capitales, exposant, indice.</li><li><strong>Ludiques :</strong> à l’envers, miroir, barré, espacé, zalgo.</li></ul><h2>Recherche et accessibilité</h2><p>Le texte stylé est un effet d’affichage et il coûte cher : il est introuvable. Un profil « 𝓜𝓻 𝓢𝓪𝓵𝓲𝓱 » ne correspond pas à la recherche « Mr Salih », ne se mentionne pas facilement en @, et peut être mal lu par un lecteur d’écran. Mettez le style sur le nom affiché, gardez l’orthographe normale pour le pseudo, l’URL et l’e-mail.</p><h2>Pourquoi des carrés ?</h2><p>Le rendu dépend des polices de l’appareil. Les téléphones récents couvrent les blocs mathématiques ; d’anciennes polices montrent un carré. Pour une compatibilité maximale, restez sur gras, italique, monospace, cerclé et pleine largeur.</p>",
   "others": [
    {
     "href": "/tools/name-generator/",
     "label": "Générateur de noms décorés"
    },
    {
     "href": "/tools/case-converter/",
     "label": "Convertisseur de casse"
    },
    {
     "href": "/tools/",
     "label": "Tous les outils"
    }
   ]
  }
 },
 "word-game": {
  "ar": {
   "title": "لعبة كلمة اليوم — خمسة حروف بالعربية والإنجليزية (كلمة اليوم)",
   "description": "كلمة واحدة يوميًا بالإنجليزية وأخرى بالعربية (كلمة اليوم). ست محاولات، مربعات ملوّنة، شبكة إيموجي قابلة للنسخ، وسلسلة أيام محفوظة في المتصفح. مجاني وبلا حساب.",
   "h1": "لعبة كلمة اليوم",
   "lede": "كلمة من خمسة أحرف كل يوم بالعربية وأخرى بالإنجليزية: ست محاولات، مربعات ملوّنة، وشبكة إيموجي تنسخها وتشاركها. الكلمة نفسها للجميع، بلا حساب.",
   "appName": "لعبة كلمة اليوم",
   "badge": "سريع ومجاني وقابل للمشاركة · يعمل في متصفحك · بلا حساب",
   "homeLabel": "الرئيسية",
   "toolsLabel": "الأدوات",
   "faqTitle": "أسئلة شائعة",
   "moreLabel": "ألعاب أخرى",
   "faqs": [
    {
     "q": "كيف تعمل اللعبة؟",
     "a": "كل يوم كلمة من خمسة أحرف بالإنجليزية وأخرى من خمسة أحرف بالعربية. لديك ست محاولات؛ بعد كل محاولة يظهر أخضر للحرف في مكانه الصحيح، وأصفر للحرف الموجود في كلمة أخرى، ورمادي للحرف غير الموجود."
    },
    {
     "q": "كيف أشارك نتيجتي؟",
     "a": "عند انتهاء الجولة اضغط «نسخ النتيجة»: تحصل على شبكة المربعات الملوّنة دون الحروف، جاهزة للصق في واتساب أو إكس أو المجموعات. وهناك زر مشاركة يفتح قائمة المشاركة في الهاتف."
    },
    {
     "q": "هل الكلمة نفسها للجميع؟",
     "a": "نعم. تُختار الكلمة من التاريخ، فيحصل كل من يفتح الصفحة في اليوم نفسه على الكلمة نفسها باللغتين، وتأتي كلمة جديدة بعد منتصف الليل بتوقيت جهازك."
    },
    {
     "q": "لماذا رُفضت كلمتي العربية؟",
     "a": "تحتاج اللوحة العربية إلى كلمة من خمسة أحرف. تُوحَّد أشكال الهمزة (أ إ آ تصبح ا) وتُتجاهل الحركات والتطويل، لكن الكلمة الأقصر أو الأطول تُرفض."
    },
    {
     "q": "هل تُحفظ سلسلة أيامي وإحصائياتي؟",
     "a": "تُحفظ الإحصائيات وسلسلة الأيام وتقدّم اليوم في localStorage داخل متصفحك فقط. لا حساب ولا كوكيز ولا إرسال إلى أي خادم؛ ومسح بيانات الموقع يعيدها إلى الصفر."
    }
   ],
   "steps": [
    {
     "name": "اختر اللغة",
     "text": "English أو عربي — لكل لغة كلمتها اليومية."
    },
    {
     "name": "خمّن كلمة من خمسة أحرف",
     "text": "استخدم لوحة المفاتيح واضغط Enter. أخضر صحيح، أصفر في مكان آخر، رمادي غير موجود."
    },
    {
     "name": "شارك الشبكة",
     "text": "بعد الجولة انسخ شبكة الإيموجي والصقها في أي مكان، وعُد غدًا لكلمة جديدة."
    }
   ],
   "features": [
    "كلمة يومية بالعربية والإنجليزية",
    "ست محاولات بمربعات خضراء وصفراء ورمادية",
    "شبكة إيموجي للمشاركة دون كشف الحروف",
    "لوحة مفاتيح عربية على الشاشة",
    "حفظ السلسلة محليًا في المتصفح",
    "بلا حساب ولا إعلانات ولا خادم"
   ],
   "prose": "<h2>قواعد اللعبة، بلغتين</h2><p>لعبة «كلمة اليوم» فكرة بسيطة اشتهرت: ست محاولات لمعرفة كلمة من خمسة أحرف، وبعد كل محاولة يخبرك اللوح بمدى قربك. الأخضر يعني الحرف في موضعه، والأصفر يعني الحرف في الكلمة في مكان آخر، والرمادي يعني أنه ليس فيها. تعمل الصفحة بالقاعدة نفسها بالإنجليزية وبالعربية: كلمة اليوم من خمسة أحرف وبست محاولات.</p><h2>لماذا كلمة يومية لا جولات لا نهائية</h2><p>اللغز اليومي طقس مشترك صغير: كل من في المجموعة يخمّن الكلمة نفسها، فتصبح الشبكة قابلة للمقارنة. وهذا ما جعلها تنتشر: شبكة الإيموجي تسمح بالتفاخر دون إفساد اللغز. تُختار الكلمة من التاريخ، فتتغيّر عند منتصف الليل بتوقيتك، وسلسلتك محفوظة في متصفحك دون حساب أو خادم.</p><h2>ملاحظة عن الحروف العربية</h2><p>العربية تُكتب بحركات اختيارية وللهمزة أشكال عدة. للحفاظ على مقارنة عادلة تتجاهل اللوحة الحركات والتطويل وتعتبر أ إ آ حرفًا واحدًا، أما الحروف المختلفة فعلًا مثل ه وة فتبقى مختلفة. وإذا كنت تكتب بلوحة لاتينية فتُحوَّل المفاتيح تلقائيًا إلى التخطيط العربي: H تصبح ا، D تصبح ي، M تصبح ة.</p><h2>الإحصائيات والخصوصية</h2><p>تُحفظ عدد الجولات والفوز والسلسلة وأفضل سلسلة في localStorage في متصفحك فقط، وتُعاد إلى الصفر بمسح بيانات الموقع. لا يتتبّع الموقع تخميناتك ولا يرسلها إلى أي مكان.</p>",
   "others": [
    {
     "href": "/play/daily-quiz/",
     "label": "الاختبار اليومي"
    },
    {
     "href": "/play/",
     "label": "كل الألعاب"
    },
    {
     "href": "/tools/arabic-tashkeel/",
     "label": "أداة التشكيل العربي"
    }
   ]
  },
  "fr": {
   "title": "Jeu de mot du jour — 5 lettres en anglais et en arabe",
   "description": "Un mot de 5 lettres par jour en anglais et en arabe. Six essais, tuiles vertes et jaunes, grille d’émojis à copier, série gardée dans le navigateur. Gratuit, sans compte.",
   "h1": "Jeu de mot du jour",
   "lede": "Un mot de cinq lettres par jour en anglais et un autre en arabe : six essais, tuiles colorées et une grille d’émojis à coller n’importe où. Le même mot pour tout le monde, sans compte.",
   "appName": "Jeu de mot du jour",
   "badge": "Rapide, gratuit, à partager · dans votre navigateur · sans compte",
   "homeLabel": "Accueil",
   "toolsLabel": "Outils",
   "faqTitle": "Questions fréquentes",
   "moreLabel": "Autres jeux",
   "faqs": [
    {
     "q": "Comment fonctionne le jeu ?",
     "a": "Chaque jour, un mot de cinq lettres en anglais et un en arabe. Vous avez six essais ; après chaque proposition, vert = bonne lettre à la bonne place, jaune = lettre présente mais ailleurs, gris = lettre absente."
    },
    {
     "q": "Comment partager mon résultat ?",
     "a": "À la fin de la manche, « Copier le résultat » donne la grille de carrés colorés sans les lettres, prête à coller dans WhatsApp, X ou un groupe. Le bouton Partager ouvre le menu de partage du téléphone."
    },
    {
     "q": "Le mot est-il le même pour tout le monde ?",
     "a": "Oui. Le mot est tiré de la date : tous ceux qui ouvrent la page le même jour ont le même mot dans chaque langue, et un nouveau arrive à minuit heure locale."
    },
    {
     "q": "Mes statistiques sont-elles conservées ?",
     "a": "Séries et statistiques sont dans le localStorage de votre navigateur uniquement. Pas de compte, pas de cookie, rien n’est envoyé ; effacer les données du site remet tout à zéro."
    }
   ],
   "steps": [
    {
     "name": "Choisissez la langue",
     "text": "English ou عربي — chacune a son mot du jour."
    },
    {
     "name": "Proposez un mot de 5 lettres",
     "text": "Au clavier ou à l’écran, puis Entrée. Vert, jaune, gris."
    },
    {
     "name": "Partagez la grille",
     "text": "Copiez la grille d’émojis et revenez demain pour un nouveau mot."
    }
   ],
   "features": [
    "Un mot par jour en anglais et en arabe",
    "Six essais, tuiles vertes jaunes grises",
    "Grille d’émojis sans spoiler",
    "Clavier arabe à l’écran",
    "Série et statistiques en local",
    "Sans compte, sans pub, sans serveur"
   ],
   "prose": "<h2>Les règles, en deux langues</h2><p>Le principe est simple : six essais pour trouver un mot de cinq lettres, et après chaque essai le plateau indique la proximité. Vert : lettre à la bonne place. Jaune : lettre présente ailleurs. Gris : lettre absente. La page applique la même règle en anglais et en arabe, avec un mot de cinq lettres pour chaque langue.</p><h2>Pourquoi un mot par jour</h2><p>Le puzzle quotidien est un petit rituel partagé : tout le monde cherche le même mot, donc la grille est comparable. C’est ce qui a rendu Wordle célèbre — la grille d’émojis permet de se vanter sans dévoiler la réponse. Le mot est dérivé de la date : il change à minuit heure locale et votre série reste dans le navigateur, sans compte ni serveur.</p><h2>Note sur les lettres arabes</h2><p>L’arabe s’écrit avec des voyelles facultatives (tashkeel) et plusieurs formes de hamza. Pour une comparaison juste, le plateau ignore tashkeel et tatweel et traite أ إ آ comme ا ; les lettres réellement différentes comme ه et ة restent distinctes. Si vous tapez sur un clavier latin, les touches sont converties vers la disposition arabe standard.</p><h2>Confidentialité</h2><p>Statistiques, série et progression du jour sont dans le localStorage, par navigateur et par appareil. Effacer les données du site les remet à zéro. La page n’envoie jamais vos propositions nulle part.</p>",
   "others": [
    {
     "href": "/play/daily-quiz/",
     "label": "Quiz du jour"
    },
    {
     "href": "/play/",
     "label": "Tous les jeux"
    },
    {
     "href": "/tools/arabic-tashkeel/",
     "label": "Tashkeel arabe"
    }
   ]
  }
 }
};
