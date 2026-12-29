/** Daily quiz bank. Deterministic daily selection: same date -> same 5 questions and option order. */
export interface QuizQ { q: string; opts: string[]; a: number; why: string }
export const QUIZ: QuizQ[] = [
  { q: 'What does the \'T\' in GPT stand for?', opts: ['Transformer', 'Tensor', 'Text', 'Transfer'], a: 0, why: 'GPT is Generative Pre-trained Transformer; the Transformer architecture came from the 2017 \'Attention Is All You Need\' paper.' },
  { q: 'Who is credited with the 1943 model of a neuron that inspired artificial neural networks?', opts: ['Alan Turing', 'Warren McCulloch and Walter Pitts', 'Claude Shannon', 'John von Neumann'], a: 1, why: 'McCulloch and Pitts modelled neurons as logic units, a cornerstone of early connectionism.' },
  { q: 'In psychology, what is \'the Stroop effect\'?', opts: ['Forgetting a learned list under stress', 'Slower naming of ink colours when the word names a different colour', 'Seeing a face as more trustworthy if it is symmetrical', 'Preferring the first option in a list'], a: 1, why: 'The Stroop task shows automatic reading interferes with colour naming: a hardwired conflict between two channels.' },
  { q: 'Which company published the \'Attention Is All You Need\' paper that introduced Transformers?', opts: ['Google', 'Meta', 'OpenAI', 'DeepMind'], a: 0, why: 'Eight Google researchers authored it in June 2017; Meta\'s counterpart came later with LLaMA.' },
  { q: 'How many bytes does one Base64 character carry, roughly?', opts: ['6 bits', '8 bits', '4 bits', '16 bits'], a: 0, why: 'Base64 uses 64 characters, so each holds log2(64) = 6 bits; three bytes become four characters.' },
  { q: 'What did the famous Milgram experiment of 1961 actually measure?', opts: ['Memory span under noise', 'Obedience to an authority figure', 'Conformity in a group of peers', 'Reaction time to sound'], a: 1, why: 'Participants believed they were delivering electric shocks when an experimenter directed them to: obedience, not memory.' },
  { q: 'Which of these is a real open-weight model family?', opts: ['LLaMA', 'Kotlin', 'Blazor', 'Graphite'], a: 0, why: 'LLaMA is Meta\'s open-weight LLM family released from 2023 onwards.' },
  { q: 'The \'Tip of the tongue\' phenomenon is studied in which part of psychology?', opts: ['Psychophysics', 'Memory research', 'Perception', 'Developmental psychology'], a: 1, why: 'It is a retrieval failure from memory: feeling you know a word without being able to produce it.' },
  { q: 'What does a \'hash function\' guarantee?', opts: ['It can be reversed with the right key', 'The same input always gives the same output', 'It encrypts text with a password', 'It compresses images losslessly'], a: 1, why: 'A hash is deterministic and one-way: same input, same output; hard to reverse.' },
  { q: 'In the bystander effect, help is less likely when…', opts: ['the person needing help is a stranger', 'more people are present', 'the situation is an emergency', 'the victim is a child'], a: 1, why: 'Latané and Darley found diffusion of responsibility: more witnesses, less helping.' },
  { q: 'Which language is typically written without short vowels, making \'tashkeel\' optional?', opts: ['Hebrew', 'Arabic', 'Persian', 'All of these'], a: 3, why: 'Arabic, Hebrew and Persian all write consonants in the standard script, with vowel marks optional.' },
  { q: 'What was the name of the first widely used web browser with graphical images, released 1993?', opts: ['Mosaic', 'Netscape Navigator', 'Internet Explorer', 'Opera'], a: 0, why: 'NCSA Mosaic popularised inline images; Netscape came a year later.' },
  { q: 'Which memory store holds about 7 ± 2 chunks according to Miller\'s 1956 paper?', opts: ['Long-term memory', 'Sensory memory', 'Short-term memory', 'Procedural memory'], a: 2, why: 'George Miller\'s \'The Magical Number Seven, Plus or Minus Two\' is about short-term memory span.' },
  { q: 'What is a \'prompt injection\' attack in AI systems?', opts: ['Hacking the training data centre', 'Hidden instructions in content an AI reads that hijack its behaviour', 'Adding tokens to slow a model down', 'Forcing a model to output emoji'], a: 1, why: 'Untrusted text in a document or web page can contain instructions the model follows, overriding the system prompt.' },
  { q: 'Which pair is the classic \'nature vs nurture\' debate about?', opts: ['Hardware and software', 'Heredity and environment', 'Consciousness and memory', 'Reward and punishment'], a: 1, why: 'The debate asks how much of behaviour comes from genes (nature) and how much from environment (nurture).' },
  { q: 'The \'Pomodoro\' technique is what?', opts: ['A spaced-repetition flashcard system', '25-minute focused work blocks with short breaks', 'A meditation breathing pattern', 'A memory-palace method'], a: 1, why: 'Francesco Cirillo\'s 1980s method: 25 minutes of focus, 5-minute break, after four rounds a longer break.' },
  { q: 'Why do LLMs generate text word (token) by token?', opts: ['To save memory only', 'Because they are trained to predict the next token', 'Because tokens are faster than characters', 'Because of copyright law'], a: 1, why: 'The training objective is next-token prediction; generation is repeated sampling from the predicted distribution.' },
  { q: 'Which sleep stage is most tied to memory consolidation?', opts: ['REM sleep only', 'Deep slow-wave sleep (N3) and REM both contribute', 'Stage 1 only', 'Dreamless light sleep'], a: 1, why: 'Slow-wave sleep supports declarative consolidation; REM supports procedural and emotional memory.' },
  { q: 'In a Wordle-style game, a yellow tile means…', opts: ['the letter is in the right place', 'the letter is in the word but in another place', 'the letter is not in the word', 'the letter is repeated'], a: 1, why: 'Green = right letter, right spot; yellow = right letter, wrong spot; grey = absent.' },
  { q: 'What does \'open source\' require of a software licence?', opts: ['You must give the code a patent', 'The source code is available and modification or redistribution is allowed', 'Software must cost zero', 'The software must be written in C'], a: 1, why: 'Free and open-source licences grant access to source and the freedom to use, study, modify and share; they may still allow charging.' },
  { q: 'Which of these is a classic symptom of attention deficit?', opts: ['Being bored sometimes', 'Difficulty sustaining attention across weeks and settings', 'Liking video games', 'Being talkative'], a: 1, why: 'Diagnosis requires persistent, impairing patterns across time and settings, not occasional boredom or preference for games.' },
  { q: 'What is \'overfitting\' in machine learning?', opts: ['A model that is too small to learn', 'A model that memorises the training data and generalises poorly', 'Too many features in a dataset', 'Training for too many epochs'], a: 1, why: 'Overfit models do great on training data and worse on new data; regularisation and held-out sets fight it.' },
  { q: 'The word \'gaslighting\' comes from…', opts: ['A 1938 play and 1944 film named Gas Light', 'A 1950s psychology textbook', 'A 1990s TV drama', 'A court case in 1920'], a: 0, why: 'The film Gas Light made famous the man dimming the lamps and denying it to make his wife doubt her perception.' },
  { q: 'What is the primary function of the hippocampus?', opts: ['Regulating body temperature', 'Forming and consolidating new memories', 'Controlling fine motor movement', 'Producing dopamine'], a: 1, why: 'The hippocampus is central to forming new episodic and spatial memories; damage causes anterograde amnesia.' },
  { q: 'Which of these websites was launched as a wiki in 2001?', opts: ['Reddit', 'Wikipedia', 'Archive.org', 'Slashdot'], a: 1, why: 'Wikipedia launched January 2001; Archive.org is the Wayback Machine\'s home (1996).' },
  { q: 'In probability, what is the \'base rate fallacy\'?', opts: ['Ignoring the prior prevalence of an event in favour of specific evidence', 'Assuming every outcome is equally likely', 'Counting outcomes wrongly', 'Mistaking correlation for causation'], a: 0, why: 'It is deciding from a vivid description while ignoring how common the condition actually is — classic in medical testing.' },
  { q: 'What does an AI \'context window\' mean?', opts: ['A browser pop-up blocked by the model', 'The amount of text the model can consider at once', 'The time window for training data', 'A screenshot of the prompt'], a: 1, why: 'Context window: how many tokens of conversation or documents a model can attend to during one call.' },
  { q: 'Which famous test, created by Alan Turing in 1950, asks whether a machine can fool a human into thinking it is human?', opts: ['The Turing test', 'The Turing completeness proof', 'The Chinese room', 'The Gödel test'], a: 0, why: 'The \'imitation game\' from Turing\'s 1950 paper Computing Machinery and Intelligence.' },
  { q: 'What does \'cognitive dissonance\' refer to?', opts: ['Discomfort from holding conflicting beliefs', 'A hearing disorder', 'A type of attention deficit', 'Two people disagreeing in an argument'], a: 0, why: 'Festinger\'s theory: holding inconsistent beliefs or beliefs and actions creates discomfort, motivating change of belief or rationalisation.' },
  { q: 'Which protocol secures web traffic with a certificate?', opts: ['HTTP', 'TLS', 'DNS', 'SMTP'], a: 1, why: 'TLS (often called HTTPS) encrypts traffic and uses certificates; DNS resolves names, SMTP carries email.' },
  { q: 'In psychology, a \'confirmation bias\' makes someone…', opts: ['Prefer photos of themselves', 'Seek and remember evidence that supports their existing belief', 'Forget their own name', 'Repeat a sentence aloud'], a: 1, why: 'Confirmation bias is the selective search, interpretation and recall of information that supports a belief.' },
  { q: 'Which is the largest open-source coding repository, acquired by Microsoft in 2018?', opts: ['GitLab', 'GitHub', 'SourceForge', 'Bitbucket'], a: 1, why: 'GitHub, announced acquisition by Microsoft in June 2018.' },
  { q: '\'A good password is a long one, not a complex short one\' is the position of…', opts: ['NIST guidelines', 'ISO 27001', 'GDPR Article 32 only', 'CCTV standards'], a: 0, why: 'NIST SP 800-63B recommends length and breach screening instead of mandatory symbol rules and periodic rotation.' },
  { q: 'Why does a 16:9 video look stretched if forced into a 9:16 frame?', opts: ['Aspect ratio mismatch between frame and content', 'It is a codec problem', 'It is a bandwidth problem', 'It is a colour profile problem'], a: 0, why: 'Different width:height ratios (aspect ratios) must be cropped, padded or scaled — otherwise distortion.' },
  { q: 'Which of the following improves long-term recall most reliably?', opts: ['Re-reading the same passage once', 'Testing yourself repeatedly on it', 'Highlighting in three colours', 'Listening to it once while sleeping'], a: 1, why: 'The \'testing effect\' (retrieval practice) is one of the most robust findings in learning science.' },
  { q: 'What is an \'LLM hallucination\'?', opts: ['A visual glitch in the interface', 'A confident answer that is not grounded in facts', 'A model trained on novels', 'A model refusing to answer'], a: 1, why: 'Generating plausible text can produce false but fluent claims — the model has no built-in truthcheck.' },
  { q: 'Why does putting text inside an image not help SEO on Google Images?', opts: ['Google cannot read images at all', 'It needs alt text and captions to understand the image', 'Text in the image is always OCR-proof', 'It penalises user cameras'], a: 1, why: 'Search engines read alt attributes and surrounding page text; visible text in an image is not reliably extracted as page content.' },
  { q: 'What is the practical first step when an n8n workflow fails on a node?', opts: ['Rewrite the whole workflow', 'Look at the node\'s execution data and error message', 'Duplicate the workflow and disable the old one', 'Clear the browser cache'], a: 1, why: 'Inspect the failed execution\'s input/output and message; most failures are a credential, expression or payload shape.' },
  { q: 'How does Base64URL differ from standard Base64?', opts: ['Base64URL replaces + and / with - and _ for URLs', 'Base64URL compresses output', 'Base64URL encrypts text', 'Base64URL converts images to PDF'], a: 0, why: 'Standard Base64 uses + and /, awkward in URLs; the URL-safe variant uses - and _.' },
  { q: 'Which famous psychology experiment used a \'bobo doll\'?', opts: ['Bandura\'s observational learning studies', 'Milgram\'s obedience studies', 'Zimbardo\'s prison study', 'Asch\'s conformity line test'], a: 0, why: 'Bandura (1961) showed children imitated adults attacking an inflatable doll, supporting social learning theory.' },
  { q: 'What is the feature of a \'static site\' that makes it cheap and fast?', opts: ['Pre-built HTML files served from a CDN, no database per request', 'Running PHP on every request', 'A dedicated database server', 'Streaming generated pages'], a: 0, why: 'Static HTML cached on a CDN needs no rendering or DB per request: fast, cheap, fewer attack surfaces.' },
];
export function hashStr(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
  return h >>> 0;
}
export function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
export function shuffle<T>(arr: T[], rnd: () => number): T[] {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
export interface DailyItem { q: string; opts: string[]; a: number; why: string }
/** Return N questions for a given date key (e.g. 2026-12-29), with options shuffled. */
export function dailyQuiz(dateKey: string, n = 5): DailyItem[] {
  const rnd = mulberry32(hashStr('mq:' + dateKey));
  const idx = shuffle(QUIZ.map((_, i) => i), rnd).slice(0, n);
  return idx.map((i) => {
    const item = QUIZ[i];
    const order = shuffle(item.opts.map((_, k) => k), rnd);
    return { q: item.q, opts: order.map((k) => item.opts[k]), a: order.indexOf(item.a), why: item.why };
  });
}
export function dateKey(d = new Date()): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}
export function msUntilNextLocalMidnight(now = new Date()): number {
  const t = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1, 0, 0, 2, 0);
  return Math.max(0, t.getTime() - now.getTime());
}
