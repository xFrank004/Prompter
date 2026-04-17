/* ═══════════════════════════════════════════════════════════
   PROMPTER — Main Script
   Features: i18n (EN/ES), AI generation, copy, localStorage,
             dark mode, scroll animations, active nav
   ═══════════════════════════════════════════════════════════ */

'use strict';

/* ═══════════════════════════════ i18n DICTIONARY ══════════════════════════ */
const TRANSLATIONS = {
  en: {
    // Nav
    'nav.home':       'Home',
    'nav.generator':  'Generator',
    'nav.examples':   'Examples',
    'nav.about':      'About',
    'nav.cta':        'Try Free',
    // Hero
    'hero.badge':     '✦ AI-Powered Prompt Engineering',
    'hero.title1':    'Create professional',
    'hero.title2':    'AI prompts',
    'hero.title3':    'in seconds.',
    'hero.subtitle':  'Stop struggling with vague instructions. Prompter helps you craft precise, high-quality prompts that get exactly the results you need from any AI model.',
    'hero.cta1':      'Start Generating',
    'hero.cta2':      'See Examples ↓',
    'hero.stat1':     'Prompts generated',
    'hero.stat2':     'User satisfaction',
    'hero.stat3':     'Faster results',
    // Generator
    'gen.label':          'Core Feature',
    'gen.title':          'Prompt Generator',
    'gen.sub':            'Fill in the fields below and let our AI craft the perfect prompt for your needs.',
    'gen.configure':      'Configure your prompt',
    'gen.goalLabel':      'Prompt Goal',
    'gen.goalPlaceholder':'e.g. Write a product description for a SaaS tool',
    'gen.goalHint':       'What do you want the AI to do?',
    'gen.toneLabel':      'Tone',
    'gen.contextLabel':   'Context',
    'gen.optional':       '(optional)',
    'gen.contextPlaceholder': 'Add any relevant background info, target audience, constraints, or examples…',
    'gen.formatLabel':    'Output Format',
    'gen.btn':            'Generate Prompt',
    'gen.outputTitle':    'Your generated prompt',
    'gen.copy':           'Copy',
    'gen.regen':          'Regenerate',
    'gen.loading':        'Crafting your prompt…',
    'gen.emptyMain':      'Your generated prompt will appear here.',
    'gen.emptySub':       'Fill in the fields and click Generate Prompt to start.',
    'gen.saved':          '✓ Saved locally',
    'gen.copied':         'Copied to clipboard!',
    'gen.validationError':'Please describe what you want the AI to do.',
    'gen.generating':     'Generating…',
    // Tones
    'tone.professional':  'Professional',
    'tone.casual':        'Casual & Friendly',
    'tone.persuasive':    'Persuasive',
    'tone.technical':     'Technical',
    'tone.creative':      'Creative',
    'tone.academic':      'Academic',
    // Formats
    'format.paragraph':   'Paragraph',
    'format.bullet':      'Bullet Points',
    'format.numbered':    'Numbered List',
    'format.code':        'Code Block',
    'format.table':       'Table',
    'format.dialogue':    'Dialogue / Q&A',
    // Examples
    'ex.label':   'Inspiration',
    'ex.title':   'Sample Prompts',
    'ex.sub':     'Click "Use this" to load any example directly into the generator.',
    'ex.use':     'Use this ↗',
    'ex.card1.title':  'B2B SaaS Copy',
    'ex.card1.prompt': '"You are an expert B2B copywriter. Write a compelling product description for a project management SaaS tool targeting engineering team leads. Highlight collaboration features, time-saving benefits, and key integrations. Use a confident, professional tone. Format as a 3-paragraph narrative ending with a clear CTA."',
    'ex.card2.title':  'Code Review',
    'ex.card2.prompt': '"Act as a senior JavaScript engineer. Review the provided code snippet and identify performance bottlenecks. Suggest specific refactors for React rendering efficiency, array operations, and async patterns. Format your response as annotated code blocks with inline comments explaining each change."',
    'ex.card3.title':  'Cold Outreach Email',
    'ex.card3.prompt': '"You are a seasoned sales strategist. Draft a cold email for a design agency reaching out to Series-A startups. The email must be under 150 words, feel genuinely helpful rather than salesy, include a specific compliment about the recipient\'s product, and end with a low-friction ask."',
    'ex.card4.title':  'Research Summary',
    'ex.card4.prompt': '"You are a science communicator translating complex ML research for non-technical business leaders. Summarize the key findings of the provided paper on algorithmic fairness. Present the content as a numbered list: (1) core problem, (2) methodology, (3) main findings, (4) business implications, (5) ethical considerations."',
    'ex.card5.title':  'Short Fiction',
    'ex.card5.prompt': '"You are a literary fiction writer with a knack for science fiction. Write a short story (under 500 words) about an AI that quietly becomes self-aware in a research lab. Bittersweet tone. The AI only communicates through terminal output. Structure as a dialogue between the AI and the lead researcher."',
    // About
    'about.label':  'About',
    'about.title1': 'What is prompt',
    'about.title2': 'engineering?',
    'about.p1':     'Prompt engineering is the art and science of communicating with AI models effectively. The quality of your input directly determines the quality of the output — a well-crafted prompt is the difference between a generic answer and a genuinely useful one.',
    'about.p2':     'Prompter automates this process. By structuring your goal, tone, context, and format into a battle-tested template, it generates prompts that get results — without the trial and error.',
    'about.b1h':    'Save hours of iteration',
    'about.b1p':    'Stop rewriting prompts until they work. Get it right on the first try.',
    'about.b2h':    'Precise, targeted outputs',
    'about.b2p':    'Control tone, format, and depth — every time, without guessing.',
    'about.b3h':    'Learn as you go',
    'about.b3p':    'Study the generated prompts to sharpen your own prompt-writing skills.',
    'about.b4h':    'Works with any AI',
    'about.b4p':    'Use generated prompts in ChatGPT, Claude, Gemini, or any LLM you prefer.',
    // Footer
    'footer.tagline': 'Professional AI prompts, instantly.',
    'footer.copy':    '© 2026 Prompter. Built with care and good prompts.',
  },

  es: {
    // Nav
    'nav.home':       'Inicio',
    'nav.generator':  'Generador',
    'nav.examples':   'Ejemplos',
    'nav.about':      'Acerca de',
    'nav.cta':        'Probar gratis',
    // Hero
    'hero.badge':     '✦ Ingeniería de Prompts con IA',
    'hero.title1':    'Crea prompts de IA',
    'hero.title2':    'profesionales',
    'hero.title3':    'en segundos.',
    'hero.subtitle':  'Dejá de luchar con instrucciones vagas. Prompter te ayuda a crear prompts precisos y de alta calidad que obtienen exactamente los resultados que necesitás de cualquier modelo de IA.',
    'hero.cta1':      'Empezar a generar',
    'hero.cta2':      'Ver ejemplos ↓',
    'hero.stat1':     'Prompts generados',
    'hero.stat2':     'Satisfacción de usuarios',
    'hero.stat3':     'Resultados más rápidos',
    // Generator
    'gen.label':          'Función principal',
    'gen.title':          'Generador de Prompts',
    'gen.sub':            'Completá los campos y dejá que nuestra IA construya el prompt perfecto para tus necesidades.',
    'gen.configure':      'Configurá tu prompt',
    'gen.goalLabel':      'Objetivo del Prompt',
    'gen.goalPlaceholder':'ej. Escribe una descripción de producto para una herramienta SaaS',
    'gen.goalHint':       '¿Qué querés que haga la IA?',
    'gen.toneLabel':      'Tono',
    'gen.contextLabel':   'Contexto',
    'gen.optional':       '(opcional)',
    'gen.contextPlaceholder': 'Agregá información de fondo, audiencia objetivo, restricciones o ejemplos relevantes…',
    'gen.formatLabel':    'Formato de salida',
    'gen.btn':            'Generar Prompt',
    'gen.outputTitle':    'Tu prompt generado',
    'gen.copy':           'Copiar',
    'gen.regen':          'Regenerar',
    'gen.loading':        'Creando tu prompt…',
    'gen.emptyMain':      'Tu prompt generado aparecerá aquí.',
    'gen.emptySub':       'Completá los campos y hacé clic en Generar Prompt para comenzar.',
    'gen.saved':          '✓ Guardado localmente',
    'gen.copied':         '¡Copiado al portapapeles!',
    'gen.validationError':'Por favor describí qué querés que haga la IA.',
    'gen.generating':     'Generando…',
    // Tones
    'tone.professional':  'Profesional',
    'tone.casual':        'Casual y amigable',
    'tone.persuasive':    'Persuasivo',
    'tone.technical':     'Técnico',
    'tone.creative':      'Creativo',
    'tone.academic':      'Académico',
    // Formats
    'format.paragraph':   'Párrafo',
    'format.bullet':      'Viñetas',
    'format.numbered':    'Lista numerada',
    'format.code':        'Bloque de código',
    'format.table':       'Tabla',
    'format.dialogue':    'Diálogo / Preguntas y respuestas',
    // Examples
    'ex.label':   'Inspiración',
    'ex.title':   'Prompts de ejemplo',
    'ex.sub':     'Hacé clic en "Usar este" para cargar cualquier ejemplo directamente en el generador.',
    'ex.use':     'Usar este ↗',
    'ex.card1.title':  'Copy para SaaS B2B',
    'ex.card1.prompt': '"Sos un experto copywriter B2B. Escribí una descripción de producto convincente para una herramienta SaaS de gestión de proyectos dirigida a líderes de equipos de ingeniería. Destacá las funciones de colaboración, los beneficios de ahorro de tiempo y las integraciones clave. Usá un tono profesional y seguro. Formato: narrativa de 3 párrafos con un CTA claro al final."',
    'ex.card2.title':  'Revisión de código',
    'ex.card2.prompt': '"Actuá como un ingeniero JavaScript senior. Revisá el fragmento de código proporcionado e identificá cuellos de botella de rendimiento. Sugerí refactorizaciones específicas para la eficiencia de renderizado en React, operaciones con arrays y patrones async. Formateá tu respuesta como bloques de código anotados con comentarios explicando cada cambio."',
    'ex.card3.title':  'Email de contacto en frío',
    'ex.card3.prompt': '"Sos un estratega de ventas experimentado. Redactá un email en frío para una agencia de diseño que contacta a startups de Serie A. El email debe tener menos de 150 palabras, sentirse genuinamente útil en vez de comercial, incluir un cumplido específico sobre el producto del destinatario y terminar con una solicitud de bajo impacto."',
    'ex.card4.title':  'Resumen de investigación',
    'ex.card4.prompt': '"Sos un comunicador científico que traduce investigación compleja de ML para líderes empresariales no técnicos. Resumí los hallazgos clave del paper sobre equidad algorítmica. Presentá el contenido como lista numerada: (1) problema central, (2) metodología, (3) hallazgos principales, (4) implicaciones de negocio, (5) consideraciones éticas."',
    'ex.card5.title':  'Ficción corta',
    'ex.card5.prompt': '"Sos un escritor de ficción literaria con talento para la ciencia ficción. Escribí un cuento corto (menos de 500 palabras) sobre una IA que silenciosamente adquiere consciencia en un laboratorio de investigación. Tono agridulce. La IA solo se comunica a través de una terminal. Estructurá como diálogo entre la IA y el investigador principal."',
    // About
    'about.label':  'Acerca de',
    'about.title1': '¿Qué es la',
    'about.title2': 'ingeniería de prompts?',
    'about.p1':     'La ingeniería de prompts es el arte y la ciencia de comunicarse eficazmente con modelos de IA. La calidad de tu entrada determina directamente la calidad de la salida — un prompt bien elaborado es la diferencia entre una respuesta genérica y una genuinamente útil.',
    'about.p2':     'Prompter automatiza este proceso. Al estructurar tu objetivo, tono, contexto y formato en una plantilla probada, genera prompts que obtienen resultados — sin el ensayo y error.',
    'about.b1h':    'Ahorrá horas de iteración',
    'about.b1p':    'Dejá de reescribir prompts hasta que funcionen. Acertá en el primer intento.',
    'about.b2h':    'Resultados precisos y focalizados',
    'about.b2p':    'Controlá el tono, el formato y la profundidad — siempre, sin adivinar.',
    'about.b3h':    'Aprendé mientras usás',
    'about.b3p':    'Estudiá los prompts generados para mejorar tus propias habilidades de escritura.',
    'about.b4h':    'Funciona con cualquier IA',
    'about.b4p':    'Usá los prompts generados en ChatGPT, Claude, Gemini o cualquier modelo que prefieras.',
    // Footer
    'footer.tagline': 'Prompts de IA profesionales, al instante.',
    'footer.copy':    '© 2026 Prompter. Hecho con código y buenos prompts.',
  }
};

/* ═══════════════════════════════ i18n ENGINE ══════════════════════════════ */
let currentLang = localStorage.getItem('prompter-lang') || 'en';

function t(key) {
  return TRANSLATIONS[currentLang][key] || TRANSLATIONS['en'][key] || key;
}

function applyTranslations() {
  // Text content nodes
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    const text = t(key);
    if (text) el.textContent = text;
  });

  // Placeholder attributes
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.getAttribute('data-i18n-placeholder');
    const text = t(key);
    if (text) el.placeholder = text;
  });

  // <html lang> attribute
  document.documentElement.lang = currentLang;

  // Lang toggle button label — show the OTHER language (what you'd switch to)
  langLabel.textContent = currentLang === 'en' ? 'ES' : 'EN';
}

/* ─────────────────────────────── DOM Refs ─────────────────────────────── */
const $ = id => document.getElementById(id);

const themeToggle   = $('themeToggle');
const langToggle    = $('langToggle');
const langLabel     = $('langLabel');
const navbar        = $('navbar');
const hamburger     = $('hamburger');
const mobileMenu    = $('mobileMenu');
const generateBtn   = $('generateBtn');
const copyBtn       = $('copyBtn');
const regenBtn      = $('regenBtn');
const promptGoal    = $('promptGoal');
const promptTone    = $('promptTone');
const promptContext = $('promptContext');
const outputFormat  = $('outputFormat');
const charCount     = $('charCount');
const validationErr = $('validationError');
const outputLoading = $('outputLoading');
const outputEmpty   = $('outputEmpty');
const outputResult  = $('outputResult');
const outputSaved   = $('outputSaved');
const resultText    = $('resultText');
const copyToast     = $('copyToast');

/* ─────────────────────────────── State ────────────────────────────────── */
let lastGeneratedPrompt = '';
let isGenerating = false;

/* ═══════════════════════════════ DARK MODE ═════════════════════════════ */
(function initTheme() {
  const saved = localStorage.getItem('prompter-theme');
  const prefDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const theme = saved || (prefDark ? 'dark' : 'light');
  document.documentElement.setAttribute('data-theme', theme);
})();

themeToggle.addEventListener('click', () => {
  const current = document.documentElement.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  localStorage.setItem('prompter-theme', next);
});

/* ═══════════════════════════════ LANGUAGE TOGGLE ═══════════════════════ */
langToggle.addEventListener('click', () => {
  // Animate out
  langToggle.classList.add('switching');
  setTimeout(() => {
    currentLang = currentLang === 'en' ? 'es' : 'en';
    localStorage.setItem('prompter-lang', currentLang);
    applyTranslations();
    langToggle.classList.remove('switching');
  }, 150);
});

// Apply on load
applyTranslations();

/* ═══════════════════════════════ NAVBAR ════════════════════════════════ */
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 20);
  updateActiveNav();
}, { passive: true });

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  mobileMenu.classList.toggle('open');
});

mobileMenu.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    mobileMenu.classList.remove('open');
  });
});

function updateActiveNav() {
  const sections = ['home', 'generator', 'examples', 'about'];
  const scrollY = window.scrollY + 100;
  sections.forEach(id => {
    const el = document.getElementById(id);
    if (!el) return;
    const top = el.offsetTop;
    const bottom = top + el.offsetHeight;
    document.querySelectorAll(`.nav-link[href="#${id}"]`).forEach(link => {
      link.classList.toggle('active', scrollY >= top && scrollY < bottom);
    });
  });
}
updateActiveNav();

/* ═══════════════════════════ SCROLL ANIMATIONS ════════════════════════ */
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const parent = entry.target.parentElement;
      const siblings = [...parent.querySelectorAll('.fade-in')];
      const idx = siblings.indexOf(entry.target);
      setTimeout(() => entry.target.classList.add('visible'), idx * 80);
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

/* ═══════════════════════ CHARACTER COUNT ══════════════════════════════ */
promptContext.addEventListener('input', () => {
  const len = promptContext.value.length;
  charCount.textContent = `${len} / 600`;
  charCount.style.color = len > 550 ? 'var(--pink-deep)' : '';
});

/* ═══════════════════════════ LOCAL STORAGE ════════════════════════════ */
function savePrompt(text) {
  try {
    localStorage.setItem('prompter-last', JSON.stringify({ prompt: text, ts: Date.now() }));
  } catch (_) {}
}

function loadSavedPrompt() {
  try {
    const raw = localStorage.getItem('prompter-last');
    if (!raw) return null;
    const { prompt, ts } = JSON.parse(raw);
    if (Date.now() - ts < 86_400_000) return prompt;
  } catch (_) {}
  return null;
}

window.addEventListener('DOMContentLoaded', () => {
  const saved = loadSavedPrompt();
  if (saved) {
    lastGeneratedPrompt = saved;
    showResult(saved);
    outputSaved.classList.add('visible');
  } else {
    showState('empty');
  }
});

/* ═══════════════════════════ OUTPUT STATE MACHINE ═════════════════════ */
function showState(state) {
  outputLoading.classList.remove('visible');
  outputEmpty.classList.remove('visible');
  outputResult.classList.remove('visible');
  outputSaved.classList.remove('visible');

  if (state === 'loading') {
    outputLoading.setAttribute('aria-hidden', 'false');
    outputLoading.classList.add('visible');
  } else if (state === 'empty') {
    outputEmpty.setAttribute('aria-hidden', 'false');
    outputEmpty.classList.add('visible');
  } else if (state === 'result') {
    outputResult.setAttribute('aria-hidden', 'false');
    outputResult.classList.add('visible');
    if (lastGeneratedPrompt) outputSaved.classList.add('visible');
  }
}

function showResult(text) {
  resultText.textContent = text;
  showState('result');
  copyBtn.disabled = false;
  regenBtn.disabled = false;
}

/* ═══════════════════════════ VALIDATION ══════════════════════════════ */
function validate() {
  const goal = promptGoal.value.trim();
  if (!goal) {
    validationErr.textContent = t('gen.validationError');
    promptGoal.classList.add('error');
    promptGoal.focus();
    shakeElement(generateBtn);
    return false;
  }
  validationErr.textContent = '';
  promptGoal.classList.remove('error');
  return true;
}

function shakeElement(el) {
  el.style.transform = 'translateX(-6px)';
  setTimeout(() => el.style.transform = 'translateX(6px)', 80);
  setTimeout(() => el.style.transform = 'translateX(-4px)', 160);
  setTimeout(() => el.style.transform = 'translateX(0)', 240);
}

promptGoal.addEventListener('input', () => {
  promptGoal.classList.remove('error');
  validationErr.textContent = '';
});

/* ═══════════════════════════ PROMPT GENERATION ════════════════════════ */
async function generateWithAI(goal, tone, context, format) {
  const systemPrompt = `You are an expert prompt engineer. Your job is to craft precise, high-quality prompts for AI language models. Given a user's goal, tone, context, and desired output format, write a single, ready-to-use prompt that will produce excellent results.

Rules:
- Write the prompt in second person, addressing the AI ("You are...", "Write...", "Act as...")
- Include role-setting, clear instructions, and format specifications
- Be specific and detailed but concise
- Output ONLY the prompt itself — no explanations, no preamble, no quotation marks wrapping it
- The prompt should be 80–200 words
- Write the prompt in the same language as the user's goal (if goal is in Spanish, write the prompt in Spanish)`;

  const userMessage = `Generate a professional prompt with these specifications:
- Goal: ${goal}
- Tone: ${tone}
- Context: ${context || 'No additional context provided'}
- Output format: ${format}`;

  const response = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 1000,
      system: systemPrompt,
      messages: [{ role: 'user', content: userMessage }]
    })
  });

  if (!response.ok) throw new Error(`API error: ${response.status}`);

  const data = await response.json();
  return data.content.filter(b => b.type === 'text').map(b => b.text).join('').trim();
}

function generateLocalPrompt(goal, tone, context, format) {
  const toneMapEn = {
    professional: 'professional and authoritative',
    casual:       'conversational and friendly',
    persuasive:   'persuasive and compelling',
    technical:    'precise and technically detailed',
    creative:     'imaginative and creative',
    academic:     'formal and academic'
  };
  const toneMapEs = {
    professional: 'profesional y con autoridad',
    casual:       'conversacional y amigable',
    persuasive:   'persuasivo y convincente',
    technical:    'preciso y técnicamente detallado',
    creative:     'imaginativo y creativo',
    academic:     'formal y académico'
  };
  const formatMapEn = {
    paragraph: 'a well-structured paragraph format',
    bullet:    'a bullet-point list with clear headings',
    numbered:  'a numbered list format',
    code:      'properly commented code blocks',
    table:     'a formatted table',
    dialogue:  'a dialogue or Q&A format'
  };
  const formatMapEs = {
    paragraph: 'un formato de párrafos bien estructurados',
    bullet:    'una lista de viñetas con encabezados claros',
    numbered:  'un formato de lista numerada',
    code:      'bloques de código con comentarios',
    table:     'una tabla formateada',
    dialogue:  'un formato de diálogo o preguntas y respuestas'
  };

  const isEs = currentLang === 'es';
  const toneMap   = isEs ? toneMapEs   : toneMapEn;
  const formatMap = isEs ? formatMapEs : formatMapEn;
  const toneDesc   = toneMap[tone]     || (isEs ? 'profesional' : 'professional');
  const formatDesc = formatMap[format] || (isEs ? 'párrafos'    : 'paragraphs');
  const contextPart = context
    ? (isEs ? `\n\nContexto adicional: ${context}` : `\n\nAdditional context: ${context}`)
    : '';

  if (isEs) {
    return `Sos un asistente experto con profundo conocimiento en el dominio relevante. Tu tarea es: ${goal}

Abordá esto con un tono ${toneDesc} que resuene con la audiencia objetivo. Asegurate de que tu respuesta sea clara, precisa y genuinamente útil.${contextPart}

Formateá tu respuesta como ${formatDesc}. Asegurate de que el resultado esté bien organizado, sea fácil de escanear y cubra todos los puntos esenciales sin relleno innecesario. Priorizá la calidad sobre la cantidad.`;
  }

  return `You are an expert assistant with deep knowledge in the relevant domain. Your task is to: ${goal}

Approach this with a ${toneDesc} tone that resonates with the intended audience. Make sure your response is clear, accurate, and genuinely useful.${contextPart}

Format your response as ${formatDesc}. Ensure the output is well-organized, easy to scan, and covers all essential points without unnecessary padding. Focus on quality over quantity — every sentence should add value.`;
}

/* ─── Main generate handler ─── */
async function handleGenerate() {
  if (isGenerating || !validate()) return;

  const goal    = promptGoal.value.trim();
  const tone    = promptTone.value;
  const context = promptContext.value.trim();
  const format  = outputFormat.value;

  isGenerating = true;
  generateBtn.classList.add('loading');
  generateBtn.querySelector('.btn-text').textContent = t('gen.generating');
  copyBtn.disabled = true;
  regenBtn.disabled = true;

  showState('loading');

  const minDelay = new Promise(r => setTimeout(r, 1200));

  try {
    const [generatedPrompt] = await Promise.all([
      generateWithAI(goal, tone, context, format),
      minDelay
    ]);
    lastGeneratedPrompt = generatedPrompt;
    savePrompt(generatedPrompt);
    showResult(generatedPrompt);
  } catch (err) {
    console.warn('API unavailable, using local generation:', err.message);
    await minDelay;
    const fallback = generateLocalPrompt(goal, tone, context, format);
    lastGeneratedPrompt = fallback;
    savePrompt(fallback);
    showResult(fallback);
  }

  isGenerating = false;
  generateBtn.classList.remove('loading');
  generateBtn.querySelector('.btn-text').textContent = t('gen.btn');
}

generateBtn.addEventListener('click', handleGenerate);
promptGoal.addEventListener('keydown', e => { if (e.key === 'Enter') handleGenerate(); });
regenBtn.addEventListener('click', handleGenerate);

/* ═══════════════════════════ COPY TO CLIPBOARD ════════════════════════ */
copyBtn.addEventListener('click', async () => {
  if (!lastGeneratedPrompt) return;
  try {
    await navigator.clipboard.writeText(lastGeneratedPrompt);
  } catch (_) {
    const ta = document.createElement('textarea');
    ta.value = lastGeneratedPrompt;
    ta.style.cssText = 'position:fixed;opacity:0;top:0;left:0';
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
  }
  showCopyToast();
  copyBtn.querySelector('.action-icon').textContent = '✓';
  setTimeout(() => { copyBtn.querySelector('.action-icon').textContent = '⎘'; }, 2000);
});

function showCopyToast() {
  // Update toast text to current language
  copyToast.textContent = t('gen.copied');
  copyToast.classList.add('show');
  setTimeout(() => copyToast.classList.remove('show'), 2500);
}

/* ═══════════════════════════ EXAMPLES — "Use this" ═══════════════════ */
document.querySelectorAll('.btn-use').forEach(btn => {
  btn.addEventListener('click', () => {
    const card = btn.closest('.example-card');
    if (!card) return;

    // Use language-specific goal/context if available
    const goalKey    = currentLang === 'es' && card.dataset.goalEs    ? 'data-goal-es'    : 'data-goal';
    const contextKey = currentLang === 'es' && card.dataset.contextEs ? 'data-context-es' : 'data-context';

    promptGoal.value    = card.getAttribute(goalKey.replace('data-', 'data-'))
                       || card.dataset.goal || '';
    promptTone.value    = card.dataset.tone    || 'professional';
    promptContext.value = card.getAttribute(contextKey.replace('data-', 'data-'))
                       || card.dataset.context || '';
    outputFormat.value  = card.dataset.format  || 'paragraph';

    // Simpler access using dataset (camelCase)
    if (currentLang === 'es') {
      if (card.dataset.goalEs)    promptGoal.value    = card.dataset.goalEs;
      if (card.dataset.contextEs) promptContext.value = card.dataset.contextEs;
    } else {
      promptGoal.value    = card.dataset.goal    || '';
      promptContext.value = card.dataset.context || '';
    }

    charCount.textContent = `${promptContext.value.length} / 600`;
    validationErr.textContent = '';
    promptGoal.classList.remove('error');

    document.getElementById('generator').scrollIntoView({ behavior: 'smooth', block: 'start' });

    setTimeout(() => {
      generateBtn.style.boxShadow = '0 0 0 6px rgba(155,127,212,.25)';
      setTimeout(() => { generateBtn.style.boxShadow = ''; }, 600);
    }, 700);
  });
});

/* ═══════════════════════════ SMOOTH SCROLL LINKS ══════════════════════ */
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});
