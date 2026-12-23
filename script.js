/* ==========================================================================
   LEARNMATE — APPLICATION & MOTION ENGINE
   Preserves all existing Class 10 CBSE functionality with editorial UI,
   Dark/Light theme switching, and smooth scroll-linked choreography.
   ========================================================================== */

const subjects = [
  {
    id: 'maths',
    name: 'Mathematics',
    short: 'Maths Standard',
    symbol: '∑',
    desc: 'Numbers, algebra, geometry, trigonometry and structured problem-solving.',
    groups: [
      { name: 'Number Systems', items: ['Real Numbers'] },
      { name: 'Algebra', items: ['Polynomials', 'Pair of Linear Equations in Two Variables', 'Quadratic Equations', 'Arithmetic Progressions'] },
      { name: 'Coordinate Geometry', items: ['Coordinate Geometry'] },
      { name: 'Geometry', items: ['Triangles', 'Circles'] },
      { name: 'Trigonometry', items: ['Introduction to Trigonometry', 'Trigonometric Identities', 'Heights and Distances'] },
      { name: 'Mensuration', items: ['Areas Related to Circles', 'Surface Areas and Volumes'] },
      { name: 'Statistics and Probability', items: ['Statistics', 'Probability'] }
    ],
    mistakes: {
      'Arithmetic Progressions': [
        'Confusing the first term (a) with the common difference (d).',
        'Mixing up the nth term (aₙ) and the sum of n terms (Sₙ).',
        'Not checking whether the sequence is increasing, decreasing, or constant before finding d.'
      ],
      'Real Numbers': [
        'Applying the Fundamental Theorem of Arithmetic without writing prime factorisation clearly.',
        'Forgetting that a rational number has a terminating decimal only when the denominator in lowest form has prime factors 2 and/or 5.',
        'In irrationality proofs, not stating the contradiction assumption clearly.'
      ],
      'Pair of Linear Equations in Two Variables': [
        'Choosing variables without defining what each variable represents.',
        'Changing signs incorrectly while moving terms across the equal sign.',
        'Using elimination without making the coefficients equal first.'
      ],
      'Quadratic Equations': [
        'Forgetting to write the equation in ax² + bx + c = 0 form first.',
        'Dropping the negative sign while substituting b in the quadratic formula.',
        'Confusing the discriminant with the roots themselves.'
      ],
      'Triangles': [
        'Matching the wrong corresponding sides or angles.',
        'Using BPT without checking that the line is parallel to the third side.',
        'Writing similarity without naming the correct criterion.'
      ],
      'Circles': [
        'Forgetting that the radius to the point of contact is perpendicular to the tangent.',
        'Assuming tangent lengths are equal from different external points.',
        'Not drawing radii to both points of contact before using the theorem.'
      ],
      'Introduction to Trigonometry': [
        'Mixing up perpendicular, base and hypotenuse when the angle changes.',
        'Confusing sin θ with cos θ or using the wrong ratio.',
        'Trying to memorise values without understanding the right-triangle ratios.'
      ]
    }
  },
  {
    id: 'science',
    name: 'Science',
    short: 'Physics · Chemistry · Biology',
    symbol: '◉',
    desc: 'Scientific concepts through diagrams, mechanisms, experiments and applications.',
    groups: [
      {
        name: 'Chemistry · Chemical Substances',
        items: [
          { name: 'Chemical Reactions and Equations', tag: 'Board assessment' },
          { name: 'Acids, Bases and Salts', tag: 'Board assessment' },
          { name: 'Metals and Non-metals', tag: 'Board assessment' },
          { name: 'Carbon and its Compounds', tag: 'Board assessment' },
          { name: 'Periodic Classification of Elements', tag: 'Formative learning' }
        ]
      },
      {
        name: 'Biology · World of Living',
        items: [
          { name: 'Life Processes', tag: 'Board assessment' },
          { name: 'Control and Coordination', tag: 'Board assessment' },
          { name: 'How do Organisms Reproduce?', tag: 'Board assessment' },
          { name: 'Heredity and Variation', tag: 'Formative learning' },
          { name: 'Evolution', tag: 'Formative learning' }
        ]
      },
      {
        name: 'Physics · Natural Phenomena',
        items: [
          { name: 'Light: Reflection and Refraction', tag: 'Board assessment' },
          { name: 'Human Eye and the Colourful World', tag: 'Board assessment' }
        ]
      },
      {
        name: 'Physics · Effects of Current',
        items: [
          { name: 'Electricity', tag: 'Board assessment' },
          { name: 'Magnetic Effects of Electric Current', tag: 'Board assessment' },
          { name: 'Motor, Electromagnetic Induction and Generator', tag: 'Formative learning' }
        ]
      },
      {
        name: 'Environment · Natural Resources',
        items: [{ name: 'Our Environment', tag: 'Board assessment' }]
      }
    ],
    mistakes: {
      'Electricity': [
        'Mixing up current, potential difference and resistance.',
        'Using series rules in a parallel circuit (or the other way around).',
        'Forgetting to convert units before substituting in a formula.'
      ],
      'Life Processes': [
        'Memorising names of processes without understanding what enters, what changes and what leaves.',
        'Confusing breathing with cellular respiration.',
        'Ignoring the difference between transport in plants and transport in animals.'
      ],
      'Light: Reflection and Refraction': [
        'Using the wrong sign convention in mirror or lens numericals.',
        'Confusing the focal length and radius of curvature for a spherical mirror.',
        'Drawing a ray diagram that does not match the object position.'
      ],
      'Chemical Reactions and Equations': [
        'Changing subscripts while balancing an equation.',
        'Confusing oxidation with reduction.',
        'Identifying a reaction only by its appearance instead of checking the chemical change.'
      ]
    }
  },
  {
    id: 'sst',
    name: 'Social Science',
    short: 'History · Geography · Civics · Economics',
    symbol: '◎',
    desc: 'Society understood through historical sources, maps, democratic ideas and economic reasoning.',
    groups: [
      {
        name: 'History · India and the Contemporary World – II',
        items: [
          'The Rise of Nationalism in Europe',
          'Nationalism in India',
          { name: 'The Making of a Global World', tag: 'Board subtopics 1–1.3; remaining portions for project work' },
          { name: 'The Age of Industrialisation', tag: 'Periodic assessment only' },
          'Print Culture and the Modern World'
        ]
      },
      {
        name: 'Geography · Contemporary India – II',
        items: [
          'Resources and Development',
          'Forest and Wildlife Resources',
          'Water Resources',
          'Agriculture',
          'Minerals and Energy Resources',
          'Manufacturing Industries',
          { name: 'Lifelines of National Economy', tag: 'Board exam: map pointing only' }
        ]
      },
      {
        name: 'Political Science · Democratic Politics – II',
        items: ['Power-sharing', 'Federalism', 'Gender, Religion and Caste', 'Political Parties', 'Outcomes of Democracy']
      },
      {
        name: 'Economics · Understanding Economic Development',
        items: [
          'Development',
          'Sectors of the Indian Economy',
          'Money and Credit',
          { name: 'Globalisation and the Indian Economy', tag: 'Board scope includes specified subtopics' },
          { name: 'Consumer Rights', tag: 'Project work' }
        ]
      }
    ],
    mistakes: {
      'Development': [
        'Treating per capita income as the only measure of development.',
        'Ignoring non-income goals such as security, equality and freedom.',
        'Comparing countries without checking population and income data.'
      ],
      'Political Parties': [
        'Confusing a party’s vote share with the number of seats it wins.',
        'Mixing up national and state party recognition criteria.',
        'Explaining challenges without connecting them to democratic functioning.'
      ],
      'Money and Credit': [
        'Treating every loan as equally safe without checking terms of credit.',
        'Confusing formal and informal sources of credit.',
        'Forgetting the role of collateral, interest rate and repayment conditions.'
      ]
    }
  },
  {
    id: 'english',
    name: 'English',
    short: 'Subject Code 101',
    symbol: 'Aa',
    desc: 'Reading, writing, grammar and literature built on evidence, inference and precision.',
    groups: [
      { name: 'Section A · Reading Skills', items: ['Unseen passage: factual and discursive', 'Non-continuous text: tables, lists and cues', 'Inference, analysis and vocabulary in context'] },
      { name: 'Section B · Writing Skills', items: ['Application writing', 'Factual description', 'Formal letter', 'Article writing'] },
      { name: 'Section C · Grammar', items: ['Tenses', 'Modals', 'Subject–Verb Concord', 'Reported Speech', 'Clauses', 'Determiners'] },
      { name: 'Section D · Literature', items: ['Main Course Book (MCB) · choose a lesson', 'Literature Reader · choose a prose/poetry text', 'Extract-based interpretation', 'Short and long analytical answers'] }
    ],
    mistakes: {
      'Reading': [
        'Answering from general knowledge instead of evidence in the passage.',
        'Missing the tone or purpose of the writer.',
        'Ignoring the exact wording and scope of the question.'
      ],
      'Grammar': [
        'Choosing a tense by memorising a pattern instead of reading the context.',
        'Losing subject–verb agreement in long sentences.',
        'Changing the meaning while converting reported speech.'
      ]
    }
  },
  {
    id: 'hindi',
    name: 'Hindi',
    short: 'विषय कोड 085',
    symbol: 'अ',
    desc: 'स्पर्श भाग–2, संचयन भाग–2, अपठित बोध, व्याकरण और रचनात्मक लेखन।',
    groups: [
      { name: 'पाठ्यपुस्तक · स्पर्श भाग–2', items: ['गद्य खंड · निर्धारित पाठ (पाठ का नाम खोजें या लिखें)', 'काव्य खंड · निर्धारित कविता (कविता का नाम खोजें या लिखें)'] },
      { name: 'पूरक पाठ्यपुस्तक · संचयन भाग–2', items: ['निर्धारित पूरक पाठ (पाठ का नाम लिखें)'] },
      { name: 'अपठित बोध और व्याकरण', items: ['अपठित गद्यांश', 'पदबंध', 'रचना के आधार पर वाक्य रूपांतरण', 'समास', 'मुहावरे'] },
      { name: 'रचनात्मक लेखन', items: ['अनुच्छेद लेखन', 'पत्र लेखन', 'सूचना लेखन', 'विज्ञापन लेखन', 'ई-मेल लेखन', 'लघुकथा लेखन'] }
    ],
    mistakes: {
      'व्याकरण': [
        'उत्तर में नियम तो लिखना लेकिन दिए गए वाक्य पर उसे लागू न करना।',
        'समास में विग्रह और समस्त पद के संबंध को उल्टा कर देना।',
        'मुहावरे का अर्थ जानकर भी वाक्य के संदर्भ में उसका सही प्रयोग न करना।'
      ],
      'अपठित': [
        'गद्यांश के बाहर की जानकारी जोड़ देना।',
        'प्रश्न में मांगे गए मुख्य विचार के बजाय पूरा अनुच्छेद दोहरा देना।',
        'उत्तर को स्पष्ट और संक्षिप्त न रखना।'
      ]
    }
  },
  {
    id: 'ai',
    name: 'Artificial Intelligence',
    short: 'Subject Code 417',
    symbol: '✦',
    desc: 'AI project cycle, ethical frameworks, modelling, evaluation, computer vision and NLP.',
    groups: [
      { name: 'Part A · Employability Skills', items: ['Communication Skills–II', 'Self-Management Skills–II', 'ICT Skills–II', 'Entrepreneurial Skills–II', 'Green Skills–II'] },
      {
        name: 'Part B · Subject Specific Skills',
        items: [
          'Revisiting AI Project Cycle and Ethical Frameworks for AI',
          'Advanced Concepts of Modeling in AI',
          'Evaluating Models',
          { name: 'Statistical Data', tag: 'Practical focus' },
          { name: 'Computer Vision', tag: 'Theory + practical' },
          { name: 'Natural Language Processing', tag: 'Theory + practical' },
          { name: 'Advance Python', tag: 'Practical focus' }
        ]
      }
    ],
    mistakes: {
      'AI Project Cycle': [
        'Memorising the stages without knowing what problem each stage solves.',
        'Confusing data acquisition with data exploration.',
        'Ignoring bias, privacy and the people affected by an AI solution.'
      ],
      'Evaluating Models': [
        'Confusing accuracy with overall model quality.',
        'Reading a confusion matrix without identifying actual vs predicted classes.',
        'Using a metric without checking what type of error matters.'
      ],
      'Computer Vision': [
        'Assuming a computer sees an image exactly like a human does.',
        'Confusing image classification with object detection.',
        'Ignoring the importance of training data and labels.'
      ]
    }
  }
];

const officialLinks = [
  ['Mathematics · Class X 2026–27', 'https://cbseacademic.nic.in/web_material/CurriculumMain27/SecPart1/Maths_SecP1X_2026-27.pdf'],
  ['Science · Class X 2026–27', 'https://cbseacademic.nic.in/web_material/CurriculumMain27/SecPart1/Science_SecP1_2026-27.pdf'],
  ['Social Science · Class X 2026–27', 'https://cbseacademic.nic.in/web_material/CurriculumMain27/SecPart1/SocialScience_SecP1X_2026-27.pdf'],
  ['English Communicative 101 · Class X 2026–27', 'https://cbseacademic.nic.in/web_material/CurriculumMain27/SecPart1/English_Communicative_SecP1_2026-27.pdf'],
  ['Hindi Course B 085 · Class X 2026–27', 'https://cbseacademic.nic.in/web_material/CurriculumMain27/SecPart1/Hindi_B_SecP1_2026-27.pdf'],
  ['Artificial Intelligence 417 · Class X 2026–27', 'https://cbseacademic.nic.in/web_material/Curriculum27/Sec/417-AI-X.pdf']
];

const userMaterials = [
  {
    title: 'Mathematics Standard · Chapter-wise PYQs',
    detail: 'CBSE Class X · 2022–2026 · Questions and solutions',
    url: 'assets/materials/maths-standard-pyq-2022-2026.pdf'
  },
  {
    title: 'Science · Chapter-wise PYQs',
    detail: 'CBSE Class X · 2022–2026 · Question types and marking scheme',
    url: 'assets/materials/science-pyq-2022-2026.pdf'
  },
  {
    title: 'Social Science · PYQ Collection',
    detail: 'CBSE Class X · 2022–2026 · Chapter-wise practice and maps',
    url: 'assets/materials/social-science-pyq-2022-2026.pdf'
  }
];

/* State */
let activeSubject = null;
let activeTopic = null;
let attachedFiles = [];
let selectedLanguage = localStorage.getItem('lm-language') || 'hinglish';
let selectedVoiceURI = localStorage.getItem('lm-voice') || '';
let voiceRate = Number(localStorage.getItem('lm-rate') || 1);
let availableVoices = [];
let currentPage = 'home';

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

/* Toast Notification */
function toast(msg) {
  const t = $('#toast');
  if (!t) return;
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => t.classList.remove('show'), 2600);
}

/* ==========================================================================
   DARK / LIGHT THEME TOGGLE
   ========================================================================== */
const themeQuotes = {
  dark: {
    goggins: {
      text: '"You are in danger of living a life so comfortable and soft, that you will die without ever realizing your true potential."',
      author: '— David Goggins'
    },
    items: [
      { text: '"Discipline beats motivation when motivation disappears."', author: '' },
      { text: '"Hard work beats talent when talent doesn\'t work hard."', author: '' },
      { text: '"The pain of discipline is temporary. The regret of wasted potential lasts longer."', author: '' },
      { text: '"Don\'t count the hours. Make the hours count."', author: '' },
      { text: '"Success is the sum of small efforts, repeated day in and day out."', author: '' },
      { text: '"The secret of getting ahead is getting started."', author: '' }
    ]
  },
  light: {
    goggins: {
      text: '"Be uncommon amongst uncommon people."',
      author: '— David Goggins'
    },
    items: [
      { text: '"Education is the most powerful weapon which you can use to change the world."', author: '— Nelson Mandela' },
      { text: '"Live as if you were to die tomorrow. Learn as if you were to live forever."', author: '— Mahatma Gandhi' },
      { text: '"An investment in knowledge pays the best interest."', author: '— Benjamin Franklin' },
      { text: '"It always seems impossible until it\'s done."', author: '— Nelson Mandela' },
      { text: '"Learning never exhausts the mind."', author: '— Leonardo da Vinci' },
      { text: '"Great things are done by a series of small things brought together."', author: '— Vincent van Gogh' }
    ]
  }
};

let quoteTwoIdx = 0;
let quoteThreeIdx = 3;

function setQuoteSlot(textEl, authorEl, counterEl, quoteObj, idx, total, animate) {
  if (!textEl) return;
  const apply = () => {
    textEl.textContent = quoteObj.text;
    if (authorEl) authorEl.textContent = quoteObj.author || '';
    if (counterEl) counterEl.textContent = `${String(idx + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')} · Next`;
  };
  if (!animate) {
    apply();
    return;
  }
  textEl.style.opacity = '0';
  if (authorEl) authorEl.style.opacity = '0';
  setTimeout(() => {
    apply();
    textEl.style.opacity = '1';
    if (authorEl) authorEl.style.opacity = '1';
  }, 160);
}

function updateThemeQuotes(theme, animate = false) {
  const set = themeQuotes[theme] || themeQuotes.dark;
  const gText = $('#quoteOne');
  const gAuth = $('#quoteOneAuthor');
  if (gText) {
    if (!animate) {
      gText.textContent = set.goggins.text;
      if (gAuth) gAuth.textContent = set.goggins.author;
    } else {
      gText.style.opacity = '0';
      if (gAuth) gAuth.style.opacity = '0';
      setTimeout(() => {
        gText.textContent = set.goggins.text;
        if (gAuth) gAuth.textContent = set.goggins.author;
        gText.style.opacity = '1';
        if (gAuth) gAuth.style.opacity = '1';
      }, 160);
    }
  }
  setQuoteSlot($('#quoteTwo'), $('#quoteTwoAuthor'), $('#quoteTwoNext'), set.items[quoteTwoIdx], quoteTwoIdx, set.items.length, animate);
  setQuoteSlot($('#quoteThree'), $('#quoteThreeAuthor'), $('#quoteThreeNext'), set.items[quoteThreeIdx], quoteThreeIdx, set.items.length, animate);
}

function applyTheme(theme, animateQuotes = false) {
  const next = theme === 'light' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  localStorage.setItem('lm-theme', next);
  const label = $('#themeLabel');
  if (label) label.textContent = next === 'dark' ? 'Light' : 'Dark';
  const meta = $('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', next === 'dark' ? '#0b0b0c' : '#f7f3eb');
  updateThemeQuotes(next, animateQuotes);
}

function initTheme() {
  const saved = localStorage.getItem('lm-theme') || 'dark';
  applyTheme(saved);
  $('#themeToggle')?.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme') || 'dark';
    const next = current === 'dark' ? 'light' : 'dark';
    applyTheme(next, true);
    toast(next === 'light' ? 'Switched to editorial light mode.' : 'Switched to obsidian dark mode.');
  });
}

/* ==========================================================================
   NAVIGATION
   ========================================================================== */
function showPage(name) {
  currentPage = name;
  $$('.page').forEach(p => p.classList.toggle('active', p.id === `page-${name}`));
  $$('.main-nav button').forEach(b => {
    const target = b.dataset.nav;
    b.classList.toggle('active', target === name || (name === 'chapters' && target === 'learning'));
  });
  $('#mainNav')?.classList.remove('open');
  $('#mobileMenu')?.setAttribute('aria-expanded', 'false');
  window.scrollTo({ top: 0, behavior: 'smooth' });

  // Trigger scroll reveals for newly shown page
  requestAnimationFrame(() => {
    observeReveals();
    updateScrollEffects();
  });
}

function nav(name) {
  if (name === 'chapters' && !activeSubject) name = 'learning';
  showPage(name);
}

/* ==========================================================================
   SUBJECTS & CHAPTERS
   ========================================================================== */
function countTopics(s) {
  return s.groups.reduce((n, g) => n + g.items.length, 0);
}

function subjectRowHTML(s, index) {
  const num = String(index + 1).padStart(2, '0');
  const topics = countTopics(s);
  return `
    <button class="subject-tile tile-reveal" style="--tile-delay:${index * 65}ms" data-subject="${s.id}">
      <div class="tile-top">
        <span class="tile-index">${num}</span>
        <span class="tile-code">${escapeHTML(s.short)}</span>
      </div>
      <div class="tile-body">
        <h3>${escapeHTML(s.name)}</h3>
        <p>${escapeHTML(s.desc)}</p>
      </div>
      <div class="tile-foot">
        <span>${topics} topics</span>
        <span class="tile-arrow" aria-hidden="true">↗</span>
      </div>
    </button>
  `;
}

function renderSubjectRows() {
  const markup = subjects.map((s, i) => subjectRowHTML(s, i)).join('');
  if ($('#homeSubjects')) $('#homeSubjects').innerHTML = markup;
  if ($('#allSubjects')) $('#allSubjects').innerHTML = markup;
  if ($('#subjectCount')) $('#subjectCount').textContent = `${subjects.length} subjects`;
}

function topicName(item) {
  return typeof item === 'string' ? item : item.name;
}

function topicTag(item) {
  return typeof item === 'string' ? '' : (item.tag || '');
}

function openSubject(id) {
  activeSubject = subjects.find(s => s.id === id);
  if (!activeSubject) return;
  $('#chapterTitle').textContent = activeSubject.name;
  $('#chapterDescription').textContent = activeSubject.desc;
  if ($('#chapterSymbol')) $('#chapterSymbol').textContent = activeSubject.symbol;
  $('#chapterKicker').textContent = activeSubject.short.toUpperCase();
  $('#chapterSearch').value = '';
  $('#customTopic').value = '';
  renderChapters('');
  showPage('chapters');
}

function renderChapters(query = '') {
  if (!activeSubject) return;
  const norm = query.trim().toLowerCase();
  let html = '';

  activeSubject.groups.forEach(g => {
    const found = g.items
      .map((it, ii) => ({ it, ii }))
      .filter(({ it }) => !norm || topicName(it).toLowerCase().includes(norm) || g.name.toLowerCase().includes(norm));
    if (!found.length) return;
    html += `
      <section class="chapter-group">
        <div class="chapter-group-head">
          <h3>${escapeHTML(g.name)}</h3>
          <span>${found.length} ${found.length === 1 ? 'topic' : 'topics'}</span>
        </div>
        <div class="chapter-list">
          ${found.map(({ it, ii }) => `
            <button class="chapter-item" data-topic="${encodeURIComponent(topicName(it))}">
              <span class="mono-idx">${String(ii + 1).padStart(2, '0')}</span>
              <span>
                <strong>${escapeHTML(topicName(it))}</strong>
                ${topicTag(it) ? `<small>${escapeHTML(topicTag(it))}</small>` : ''}
              </span>
              <span class="go" aria-hidden="true">→</span>
            </button>
          `).join('')}
        </div>
      </section>
    `;
  });

  $('#chapterGroups').innerHTML = html || `
    <div class="empty-state">
      No exact match in the syllabus list. Enter the full chapter or doubt name below to open a custom tutor room.
    </div>
  `;
}

/* ==========================================================================
   COMMON MISTAKES & TUTOR ROOM
   ========================================================================== */
function pickMistakes(subject, topic) {
  const map = subject.mistakes || {};
  const bestKey = Object.keys(map).find(k =>
    topic.toLowerCase().includes(k.toLowerCase()) || k.toLowerCase().includes(topic.toLowerCase())
  );
  if (bestKey) return map[bestKey];

  if (subject.id === 'maths') return [
    'Identify exactly what the question gives and what it asks before choosing a formula.',
    'Watch for sign changes, units, and variables that represent different things.',
    'Do not jump to a shortcut before checking whether the required condition is satisfied.'
  ];
  if (subject.id === 'science') return [
    'Mixing up a definition with the explanation of how or why the process happens.',
    'Ignoring units, labels, or conditions in a diagram, experiment, or numerical.',
    'Learning the conclusion without understanding the observation or evidence behind it.'
  ];
  if (subject.id === 'sst') return [
    'Writing memorised points without answering the command word in the question.',
    'Ignoring the source, map, graph, or case-study evidence provided.',
    'Giving a broad explanation when the question asks for a specific example or comparison.'
  ];
  if (subject.id === 'english') return [
    'Answering without using evidence from the passage or prescribed text.',
    'Missing the tone, purpose, or exact demand of the question.',
    'Not checking the format, word limit, and flow of the response.'
  ];
  if (subject.id === 'hindi') return [
    'उत्तर को प्रश्न के मुख्य आशय से न जोड़ना।',
    'व्याकरण के नियम को उदाहरण में सही तरह लागू न करना।',
    'रचनात्मक लेखन में विषय, क्रम और शब्द-सीमा का ध्यान न रखना।'
  ];
  return [
    'Memorising a term without understanding what it does in the full process.',
    'Mixing up similar stages, concepts, or evaluation measures.',
    'Ignoring the data, context, or ethical impact in the given situation.'
  ];
}

function escapeHTML(s) {
  return String(s).replace(/[&<>"']/g, c => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[c]));
}


function addMessage(text, who = 'user') {
  const node = document.createElement('div');
  node.className = `message ${who === 'user' ? 'user-message' : 'tutor-message'}`;
  node.innerHTML = `
    <div class="bubble">
      <p>${escapeHTML(text)}</p>
      <small>${who === 'tutor' ? 'LEARNMATE TUTOR' : 'YOU'}</small>
    </div>
  `;
  const box = $('#chatMessages');
  box.appendChild(node);
  box.scrollTop = box.scrollHeight;
}



/* ==========================================================================
   VOICE SYNTHESIS & SPEECH INPUT
   ========================================================================== */
function speak(text) {
  if (!('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text.replace(/\([^)]*\)/g, ''));
  const v = availableVoices.find(x => x.voiceURI === selectedVoiceURI)
    || availableVoices.find(x => x.lang.toLowerCase().includes('en-in'))
    || availableVoices[0];
  if (v) {
    u.voice = v;
    u.lang = v.lang;
  }
  u.rate = voiceRate;
  window.speechSynthesis.speak(u);
}

function setupVoice() {
  const sel = $('#voiceSelect');
  if (!sel) return;

  function update() {
    if (!('speechSynthesis' in window)) {
      sel.innerHTML = '<option>Speech synthesis not supported in this browser</option>';
      $('#voiceSupport').textContent = 'Try a modern desktop browser for spoken previews.';
      return;
    }
    availableVoices = window.speechSynthesis.getVoices();
    sel.innerHTML = '';
    if (!availableVoices.length) {
      sel.innerHTML = '<option value="">No system voices found</option>';
      return;
    }
    availableVoices.forEach(v => {
      const o = document.createElement('option');
      o.value = v.voiceURI;
      o.textContent = `${v.name} (${v.lang})`;
      sel.append(o);
    });
    if (selectedVoiceURI && availableVoices.some(v => v.voiceURI === selectedVoiceURI)) {
      sel.value = selectedVoiceURI;
    } else {
      const en = availableVoices.find(v => v.lang.toLowerCase().includes('en-in'))
        || availableVoices.find(v => v.lang.toLowerCase().startsWith('en'));
      if (en) {
        sel.value = en.voiceURI;
        selectedVoiceURI = en.voiceURI;
      }
    }
  }

  update();
  if ('speechSynthesis' in window) window.speechSynthesis.onvoiceschanged = update;

  sel.addEventListener('change', e => {
    selectedVoiceURI = e.target.value;
    localStorage.setItem('lm-voice', selectedVoiceURI);
    toast('Voice preference saved for this browser.');
  });

  $('#voiceRate').value = voiceRate;
  $('#rateValue').textContent = `${voiceRate.toFixed(1)}×`;
  $('#voiceRate').addEventListener('input', e => {
    voiceRate = Number(e.target.value);
    $('#rateValue').textContent = `${voiceRate.toFixed(1)}×`;
    localStorage.setItem('lm-rate', String(voiceRate));
  });

  $('#previewVoice').addEventListener('click', () => {
    speak('Hey! Welcome to LearnMate. Chalo, concept ko basics se samajhte hain. One focused step at a time.');
  });
}

function applyLanguage(lang) {
  selectedLanguage = lang;
  localStorage.setItem('lm-language', lang);
  $$('[data-lang]').forEach(b => b.classList.toggle('active', b.dataset.lang === lang));
  const modeLabel = $('#chatModeLabel');
  if (modeLabel) {
    modeLabel.textContent = lang === 'hinglish' ? 'Hinglish' : lang === 'hindi' ? 'Hindi' : 'English';
  }
  const input = $('#chatInput');
  if (input) {
    input.placeholder = lang === 'hinglish'
      ? 'Ask your doubt in Hinglish…'
      : lang === 'hindi'
        ? 'अपना प्रश्न यहाँ लिखें…'
        : 'Ask your doubt in English…';
  }
}

function attachFiles(files) {
  if (!files || !files.length) return;
  const list = $('#uploadedFiles');
  const arr = Array.from(files);
  attachedFiles = attachedFiles.concat(arr);
  list.innerHTML = attachedFiles.map((f, idx) => `
    <span class="uploaded-file">
      <span>📎 ${escapeHTML(f.name)}</span>
      <button type="button" data-remove-file="${idx}" aria-label="Remove file" style="color:var(--accent);font-weight:700;">×</button>
    </span>
  `).join('');
  toast(`${arr.length} file(s) attached to this chapter session.`);
}

function speechInput() {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) {
    toast('Speech input is not supported here. Try Chrome on desktop.');
    return;
  }
  const rec = new SR();
  rec.lang = selectedLanguage === 'hindi' ? 'hi-IN' : 'en-IN';
  rec.interimResults = false;
  const btn = $('#micButton');
  btn.classList.add('listening');
  rec.onresult = e => {
    $('#chatInput').value = e.results[0][0].transcript;
    btn.classList.remove('listening');
    toast('Speech added. Review and press Enter to send.');
  };
  rec.onerror = () => {
    btn.classList.remove('listening');
    toast('Could not capture speech. Please try again.');
  };
  rec.onend = () => btn.classList.remove('listening');
  rec.start();
}

/* ==========================================================================
   MATERIALS RENDERING
   ========================================================================== */
function renderMaterials() {
  if ($('#userMaterials')) {
    $('#userMaterials').innerHTML = userMaterials.map(m => `
      <article class="resource-card">
        <div>
          <div class="pdf-tag">PDF · 2022–2026</div>
          <h3>${escapeHTML(m.title)}</h3>
          <p>${escapeHTML(m.detail)}</p>
        </div>
        <a href="${m.url}" target="_blank" rel="noopener">Open PDF ↗</a>
      </article>
    `).join('');
  }
  if ($('#officialLinks')) {
    $('#officialLinks').innerHTML = officialLinks.map(([label, url]) => `
      <a class="official-link" href="${url}" target="_blank" rel="noopener">
        <strong>${escapeHTML(label)}</strong>
        <span>↗</span>
      </a>
    `).join('');
  }
}

/* ==========================================================================
   SCROLL CHOREOGRAPHY — REVEALS, PARALLAX & PROGRESS BAR
   ========================================================================== */
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let revealObserver = null;

function prepareQuoteMasks() {
  ['#quoteOne', '#quoteTwo', '#quoteThree'].forEach(sel => {
    const el = $(sel);
    if (el) {
      el.classList.remove('reveal', 'reveal-pending');
      el.classList.add('quote-mask', 'is-visible');
      el.style.opacity = '1';
      el.style.clipPath = 'none';
    }
  });
}

function observeReveals() {
  prepareQuoteMasks();
  const targets = $$('.page.active .reveal, .page.active .reveal-line, .page.active .quote-mask, .page.active .tile-reveal');
  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    targets.forEach(el => el.classList.add('is-visible'));
    return;
  }
  if (!revealObserver) {
    revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.16, rootMargin: '0px 0px -48px 0px' });
  }
  targets.forEach(el => {
    const r = el.getBoundingClientRect();
    if (r.top < window.innerHeight * 0.96) {
      el.classList.add('is-visible');
    } else if (!el.classList.contains('is-visible')) {
      revealObserver.observe(el);
    }
  });
}

// Smooth lerped scroll loop for scroll progress + Goggins parallax
let currentProgress = 0;
let targetProgress = 0;
let currentImgY = 0;
let targetImgY = 0;
let currentImgScale = 1.04;
let targetImgScale = 1.04;
let rafRunning = false;

function computeScrollTargets() {
  const docH = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  targetProgress = Math.min(100, Math.max(0, (window.scrollY / docH) * 100));

  const grindSection = $('#section-grind');
  if (grindSection && currentPage === 'home') {
    const rect = grindSection.getBoundingClientRect();
    const vh = window.innerHeight;
    const progress = Math.min(1, Math.max(0, (vh - rect.top) / (vh + rect.height)));
    targetImgY = (progress - 0.5) * 44;
    targetImgScale = 1.02 + (1 - progress) * 0.055;
  }
}

function animateScrollFrame() {
  const ease = 0.095;
  currentProgress += (targetProgress - currentProgress) * ease;
  const bar = $('#scrollProgress');
  if (bar) bar.style.width = `${currentProgress.toFixed(2)}%`;

  if (!prefersReducedMotion) {
    currentImgY += (targetImgY - currentImgY) * ease;
    currentImgScale += (targetImgScale - currentImgScale) * ease;
    const img = $(document.documentElement.getAttribute('data-theme') === 'light' ? '.grind-img-light' : '.grind-img-dark');
    if (img) {
      img.style.transform = `translate3d(0, ${currentImgY.toFixed(2)}px, 0) scale(${currentImgScale.toFixed(4)})`;
    }
  }

  const stillMoving =
    Math.abs(targetProgress - currentProgress) > 0.04 ||
    Math.abs(targetImgY - currentImgY) > 0.06 ||
    Math.abs(targetImgScale - currentImgScale) > 0.0004;

  if (stillMoving) {
    requestAnimationFrame(animateScrollFrame);
  } else {
    rafRunning = false;
  }
}

function updateScrollEffects() {
  computeScrollTargets();
  if (!rafRunning) {
    rafRunning = true;
    requestAnimationFrame(animateScrollFrame);
  }
}

window.addEventListener('scroll', updateScrollEffects, { passive: true });
window.addEventListener('resize', updateScrollEffects, { passive: true });

/* ==========================================================================
   EVENT DELEGATION & INIT
   ========================================================================== */
document.addEventListener('click', e => {
  const removeBtn = e.target.closest('[data-remove-file]');
  if (removeBtn) {
    const idx = Number(removeBtn.dataset.removeFile);
    attachedFiles.splice(idx, 1);
    const list = $('#uploadedFiles');
    if (!attachedFiles.length) {
      list.innerHTML = '';
    } else {
      list.innerHTML = attachedFiles.map((f, i) => `
        <span class="uploaded-file">
          <span>📎 ${escapeHTML(f.name)}</span>
          <button type="button" data-remove-file="${i}" aria-label="Remove file" style="color:var(--accent);font-weight:700;">×</button>
        </span>
      `).join('');
    }
    return;
  }

  const navBtn = e.target.closest('[data-nav]');
  if (navBtn) {
    e.preventDefault();
    nav(navBtn.dataset.nav);
    return;
  }

  const subjectBtn = e.target.closest('[data-subject]');
  if (subjectBtn) {
    const sid = subjectBtn.dataset.subject;
    if (subjectBtn.closest('#homeSubjects')) {
      showPage('learning');
      setTimeout(() => {
        const targetTile = $(`#allSubjects [data-subject="${sid}"]`);
        $$('#allSubjects .subject-tile').forEach(el => el.classList.remove('is-focused'));
        if (targetTile) {
          targetTile.classList.add('is-focused');
          targetTile.scrollIntoView({ behavior: 'smooth', block: 'center' });
          setTimeout(() => targetTile.classList.remove('is-focused'), 2400);
        }
      }, 60);
    } else {
      openSubject(sid);
    }
    return;
  }

  const topicBtn = e.target.closest('[data-topic]');
  if (topicBtn) {
    openTutor(decodeURIComponent(topicBtn.dataset.topic));
    return;
  }
});

$('#mobileMenu')?.addEventListener('click', () => {
  const open = $('#mainNav').classList.toggle('open');
  $('#mobileMenu').setAttribute('aria-expanded', String(open));
});

$('#subjectSearch')?.addEventListener('input', e => {
  const q = e.target.value.toLowerCase();
  const filtered = subjects.filter(s =>
    (s.name + ' ' + s.short + ' ' + s.desc + ' ' + s.groups.flatMap(g => g.items.map(topicName)).join(' '))
      .toLowerCase()
      .includes(q)
  );
  $('#allSubjects').innerHTML = filtered.length
    ? filtered.map((s, i) => subjectRowHTML(s, i)).join('')
    : '<div class="empty-state">No subjects matched your query. Try another keyword.</div>';
  $('#subjectCount').textContent = `${filtered.length} ${filtered.length === 1 ? 'subject' : 'subjects'}`;
});

$('#chapterSearch')?.addEventListener('input', e => renderChapters(e.target.value));

$('#openCustomTopic')?.addEventListener('click', () => {
  const q = $('#customTopic').value.trim();
  if (!q) {
    toast('Type a chapter or topic name first.');
    return;
  }
  openTutor(q);
});

$('#customTopic')?.addEventListener('keydown', e => {
  if (e.key === 'Enter') $('#openCustomTopic').click();
});

$('#tutorBack')?.addEventListener('click', () => activeSubject ? showPage('chapters') : showPage('learning'));

$('#chatForm')?.addEventListener('submit', e => {
  e.preventDefault();
  sendChat($('#chatInput').value);
});

$('#chatSuggestions')?.addEventListener('click', e => {
  const b = e.target.closest('button');
  if (b) sendChat(b.dataset.prompt || b.textContent);
});

$('#clearChat')?.addEventListener('click', () => {
  $('#chatMessages').innerHTML = '';
  addMessage('Conversation cleared. Pick a doubt and start again.', 'tutor');
});

$('#micButton')?.addEventListener('click', speechInput);
$('#chapterFiles')?.addEventListener('change', e => attachFiles(e.target.files));

$('#languageChoices')?.addEventListener('click', e => {
  const b = e.target.closest('[data-lang]');
  if (b) applyLanguage(b.dataset.lang);
});

$('#globalSearch')?.addEventListener('keydown', e => {
  if (e.key !== 'Enter') return;
  const q = e.target.value.trim();
  if (!q) return;
  const found = subjects
    .flatMap(s => s.groups.flatMap(g => g.items.map(topicName).map(t => ({ s, t }))))
    .find(x => x.t.toLowerCase().includes(q.toLowerCase()));
  if (found) {
    openSubject(found.s.id);
    setTimeout(() => openTutor(found.t), 0);
  } else {
    activeSubject = subjects[0];
    openSubject(activeSubject.id);
    $('#customTopic').value = q;
    toast('No exact match — open it using the custom topic box below.');
  }
});

document.addEventListener('keydown', e => {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    const target = currentPage === 'learning' ? $('#subjectSearch') : $('#globalSearch');
    target?.focus();
  }
  if (e.key === 'Escape') {
    $('#mainNav')?.classList.remove('open');
    $('#mobileMenu')?.setAttribute('aria-expanded', 'false');
  }
});


/* ==========================================================================
   FINAL CLASSROOM UPGRADE — BUILT-IN KNOWLEDGE, PYQ INDEX, BOARD & ADAPTER
   ========================================================================== */
const subjectKnowledge = {
  maths: {
    code: 'Mathematics Standard (041)',
    prereqs: ['Basic algebraic manipulation & sign rules', 'Clean prime factorisation and ratio/proportion fluency', 'Labelled rough diagram habit before substituting formulas'],
    purpose: 'Turns word problems and unfamiliar board scenarios into step-by-step logical proofs and exact numerical solutions.',
    hinglishTip: 'Pehle given likho, phir jo find karna hai usko identify karo. Formula tabhi uthao jab condition satisfy ho rahi ho.',
    equationNote: 'Workings template:\n\n1. Given:     (list exact values + units)\n2. To find:   (target variable or statement to prove)\n3. Theorem:   (state the exact rule/identity before using it)\n4. Steps:     (show one clean transformation per line)\n5. Check:     (verify sign, domain, and final units)',
    challengePrompt: 'Before asking for the solution, write your first two steps on the Classroom Board. Which theorem or identity applies here, and why?'
  },
  science: {
    code: 'Science (086)',
    prereqs: ['SI units and standard conversions before numericals', 'Core chemical symbols, valencies, and sign conventions', 'Reading labelled diagrams and experimental observations'],
    purpose: 'Connects real-world phenomena—electricity, light, reactions, and living systems—to cause-and-effect evidence and board-ready explanations.',
    hinglishTip: 'Ratta mat maaro ki "kya hota hai"—pehle samjho "kyun hota hai", aur diagram ya balanced equation saath rakho.',
    equationNote: 'Explanation & numerical frame:\n\n1. Concept / Law:   (state in exact NCERT terms)\n2. Mechanism:       (what enters, changes, or leaves)\n3. Formula / Eq.:   (balanced chemical eq. or SI-unit formula)\n4. Sign / Units:    (check sign convention & final unit)\n5. Conclusion:      (answer the exact command word asked)',
    challengePrompt: 'Write the governing law or balanced equation on the Classroom Board first, then explain in one line what happens if a key condition changes.'
  },
  sst: {
    code: 'Social Science (087)',
    prereqs: ['Basic timeline sense (History) and map orientation (Geography)', 'Clear distinction between definitions, causes, and impacts', 'Command-word reading: explain, compare, analyse, justify'],
    purpose: 'Builds evidence-based reasoning about historical change, geography, democratic institutions, and economic decisions.',
    hinglishTip: 'Har answer mein command word pakdo. General essay mat likho—pointwise reason + ek concrete example ya source detail do.',
    equationNote: 'Board-answer structure:\n\n1. Thesis line:   (direct answer to the question)\n2. Point 1 + ev.: (specific date, term, article, or example)\n3. Point 2 + ev.: (cause, consequence, or comparison)\n4. Point 3 + ev.: (balance/limitation where 3–5 marks asked)\n5. Map / Data:    (anchor strictly to the given source/map)',
    challengePrompt: 'Draft three short bullet keywords on the Classroom Board before writing full sentences. Does every point directly answer the command word?'
  },
  english: {
    code: 'English Communicative (101)',
    prereqs: ['Active reading for tone, purpose, and textual evidence', 'Tense, subject–verb concord, and clause accuracy', 'Format awareness for formal letters, articles, and descriptions'],
    purpose: 'Sharpens clear, structured communication and inference-based reading backed strictly by the passage or prescribed text.',
    hinglishTip: 'Passage ke bahar ki knowledge mat jodo. Exact textual cue pakdo, apni language mein clear point likho, aur word limit respect karo.',
    equationNote: 'Response checklist:\n\n1. Evidence cue:  (exact phrase or idea from text/prompt)\n2. Inference:     (what it suggests about tone/motive/idea)\n3. Format check:  (sender/date/subject/salutation if writing task)\n4. Grammar sweep: (tense consistency + subject–verb agreement)',
    challengePrompt: 'Note one exact textual phrase on the Classroom Board that proves your answer, then draft a concise 2-sentence response around it.'
  },
  hindi: {
    code: 'Hindi Course B (085)',
    prereqs: ['स्पर्श भाग–2 व संचयन भाग–2 के निर्धारित पाठों की स्पष्ट समझ', 'पदबंध, समास, वाक्य रूपांतरण और मुहावरों के मूल नियम', 'अनुच्छेद, पत्र, सूचना, विज्ञापन व ई-मेल के प्रारूप का ज्ञान'],
    purpose: 'शुद्ध भाषा, सटीक संदर्भ और सुसंगत रचनात्मक लेखन के माध्यम से अभिव्यक्ति और बोध क्षमता विकसित करता है।',
    hinglishTip: 'Vyakaran mein sirf rule yaad mat rakho—diye gaye vakya par apply karke check karo. Rachnatmak lekhan mein format aur shabd-seema zaroori hai.',
    equationNote: 'उत्तर संरचना:\n\n1. मुख्य आशय:     (प्रश्न की सीधी मांग स्पष्ट करें)\n2. संदर्भ/नियम:   (पाठ का भाव या व्याकरण नियम जोड़ें)\n3. उदाहरण प्रयोग:  (दिए गए वाक्य या विषय पर सही लागू करें)\n4. प्रारूप व सीमा:  (शब्द-सीमा व शुद्ध वर्तनी जाँचें)',
    challengePrompt: 'Classroom Board पर पहले उत्तर के 2–3 मुख्य शब्द लिखो। जाँचो कि क्या उत्तर सीधे प्रश्न के आशय से जुड़ा है?'
  },
  ai: {
    code: 'Artificial Intelligence (417)',
    prereqs: ['Logical step breakdown and basic Python/data comfort', 'Clarity on the AI Project Cycle stages in sequence', 'Awareness of data bias, privacy, and human impact'],
    purpose: 'Equips you to frame real problems responsibly, choose suitable models and evaluation metrics, and interpret outputs critically.',
    hinglishTip: 'Stage ka naam ratne se zyada zaroori hai ki wo stage kaunsa real problem solve karta hai. Accuracy ko akela quality score mat samjho.',
    equationNote: 'Evaluation & project frame:\n\n1. Problem Scoping: (4Ws: Who, What, Where, Why)\n2. Data & Features: (acquisition, quality, potential bias)\n3. Model Choice:    (rule-based vs learning-based fit)\n4. Evaluation:      (confusion matrix -> precision / recall / F1)\n5. Ethics Check:    (privacy, fairness, affected people)',
    challengePrompt: 'On the Classroom Board, write which error type (False Positive or False Negative) hurts more for this scenario—and why.'
  }
};

let activeStage = 'notes';

/* ==========================================================================
   PRE-MADE TEACHING SESSION SYSTEM
   Classroom Board = primary teaching space (step-by-step sessions)
   Tutor Chat Rail = communication, question matching, hints & commands
   My Notes Drawer = student personal multiline scratchpad
   ========================================================================== */

const SESSION_HISTORY_KEY = 'lm-session-history';

let activeSession = null;
let activeOriginalQuery = '';
let boardStepIndex = 0;
let boardPaused = false;
let boardShowHint = false;
let boardShowMistakes = false;
let boardShowSimpler = false;
let boardShowFinal = false;
let boardShowFollowup = false;
let boardShowHistory = false;
let boardUnmatchedQuery = '';
let boardBackendLoading = false;
let boardShowCheckpointAnswer = false;
let boardShowCheckpoint = false;
let boardFallbackBanner = '';
let crAttachedFiles = [];
let crConversationHistory = [];
let conversationHistory = [];
let backendHealth = { ok: false, geminiConfigured: false, model: '' };

/**
 * Secure Gemini Backend Adapter.
 * NEVER store API keys in frontend JavaScript.
 * Auto-detects /api/tutor when served via `node server.js`,
 * or uses a custom URL set via window.LEARNMATE_API_ENDPOINT.
 */
const VANGUARD_LABELS = {
  connecting: 'VANGUARD CONNECTING...',
  online: 'VANGUARD ONLINE',
  thinking: 'VANGUARD IS THINKING...',
  offline: 'VANGUARD OFFLINE',
  unconfigured: 'VANGUARD NOT CONFIGURED',
  error: 'VANGUARD CONNECTION ERROR'
};

function setVanguardStatus(state) {
  const safeState = Object.prototype.hasOwnProperty.call(VANGUARD_LABELS, state) ? state : 'offline';
  const label = VANGUARD_LABELS[safeState];
  const badges = [$('#backendStatusTag'), $('#crBackendStatus')].filter(Boolean);
  badges.forEach(el => {
    const prevState = el.getAttribute('data-state');
    const textEl = el.querySelector('.vanguard-text');
    if (prevState === safeState && textEl && textEl.textContent === label) return;

    el.classList.add('is-fading');
    window.setTimeout(() => {
      el.setAttribute('data-state', safeState);
      if (textEl) {
        textEl.textContent = label;
      } else {
        el.innerHTML = `<span class="vanguard-dot" aria-hidden="true"></span><span class="vanguard-text">${label}</span>`;
      }
      el.classList.remove('is-fading');
    }, prevState ? 110 : 0);
  });
}

function resolveApiBase() {
  if (window.LEARNMATE_API_ENDPOINT) return window.LEARNMATE_API_ENDPOINT.replace(/\/api\/tutor\/?$/, '').replace(/\/+$/, '');
  if (window.location.protocol === 'http:' || window.location.protocol === 'https:') return '';
  return null;
}

window.LearnMateBackend = {
  endpoint: window.LEARNMATE_API_ENDPOINT || ((window.location.protocol === 'http:' || window.location.protocol === 'https:') ? '/api/tutor' : ''),
  isConnected() {
    return Boolean(this.endpoint && backendHealth.ok && backendHealth.geminiConfigured);
  },
  async checkHealth() {
    setVanguardStatus('connecting');
    const base = resolveApiBase();
    if (base === null) {
      backendHealth = { ok: false, geminiConfigured: false, model: '' };
      setVanguardStatus('offline');
      return backendHealth;
    }
    try {
      const res = await fetch(`${base}/api/health`, { cache: 'no-store' });
      if (!res.ok) throw new Error('no health endpoint');
      const data = await res.json();
      backendHealth = {
        ok: Boolean(data.ok),
        geminiConfigured: Boolean(data.geminiConfigured),
        model: data.model || ''
      };
    } catch {
      backendHealth = { ok: false, geminiConfigured: false, model: '' };
    }
    if (backendHealth.ok && backendHealth.geminiConfigured) {
      setVanguardStatus('online');
    } else if (backendHealth.ok) {
      setVanguardStatus('unconfigured');
    } else {
      setVanguardStatus('offline');
    }
    return backendHealth;
  },
  async send(payload) {
    if (!this.endpoint) {
      throw new Error('No backend server detected. Run `node server.js` and open http://localhost:3000.');
    }
    const res = await fetch(this.endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      throw new Error(data.error || `Backend responded with HTTP ${res.status}`);
    }
    return {
      connected: true,
      text: data.reply || 'Updated the Classroom with a fresh Vanguard lesson.',
      session: data.session || null,
      model: data.model || backendHealth.model
    };
  }
};

function readFileForBackend(file) {
  return new Promise(resolve => {
    const name = file.name || 'file';
    const type = file.type || '';
    const isText = /\.(txt|md|csv|json|py|html)$/i.test(name) || type.startsWith('text/');
    const isBinarySupported = type.startsWith('image/') || type === 'application/pdf' || /\.(png|jpe?g|webp|pdf)$/i.test(name);
    if (isText && file.size <= 200 * 1024) {
      const r = new FileReader();
      r.onload = () => resolve({ name, mimeType: type || 'text/plain', textContent: String(r.result || '') });
      r.onerror = () => resolve({ name, mimeType: type, size: file.size });
      r.readAsText(file);
      return;
    }
    if (isBinarySupported && file.size <= 6 * 1024 * 1024) {
      const r = new FileReader();
      r.onload = () => {
        const res = String(r.result || '');
        const b64 = res.includes(',') ? res.split(',')[1] : '';
        resolve({ name, mimeType: type || (name.toLowerCase().endsWith('.pdf') ? 'application/pdf' : 'image/png'), base64: b64 });
      };
      r.onerror = () => resolve({ name, mimeType: type, size: file.size });
      r.readAsDataURL(file);
      return;
    }
    resolve({ name, mimeType: type, size: file.size });
  });
}

function getAllSessions() {
  return Array.isArray(window.LEARNMATE_SESSIONS) ? window.LEARNMATE_SESSIONS : [];
}

function loadSessionHistory() {
  try {
    const raw = localStorage.getItem(SESSION_HISTORY_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveSessionToHistory(session, originalQuery = '') {
  if (!session || !session.id) return;
  try {
    const history = loadSessionHistory().filter(item => !(item.id === session.id && item.originalQuery === originalQuery));
    history.unshift({
      id: session.id,
      subjectId: session.subjectId,
      chapter: session.chapter,
      concept: session.concept,
      type: session.type,
      source: session.source,
      originalQuery: originalQuery || '',
      timestamp: Date.now(),
      isCustomAI: Boolean(session.isCustomAI),
      customSession: session.isCustomAI ? session : null
    });
    localStorage.setItem(SESSION_HISTORY_KEY, JSON.stringify(history.slice(0, 25)));
  } catch {
    /* ignore storage quota errors */
  }
}

function detectQuestionType(query) {
  const q = (query || '').toLowerCase();
  if (/assertion|reason|both a and r/i.test(q)) return 'Assertion–Reason';
  if (/case[\s-]?based|case study|passage/i.test(q)) return 'Case-Based';
  if (/pyq|previous year|board paper|cbse 202/i.test(q)) return 'Actual PYQ';
  if (/competency|real[\s-]?life|application|why does|scenario/i.test(q)) return 'Competency-Based';
  return 'Board Standard';
}

function tokenizeQuery(text) {
  return (text || '')
    .toLowerCase()
    .replace(/[^a-z0-9√πθ°\u0900-\u097f]+/g, ' ')
    .split(/\s+/)
    .filter(w => w.length >= 2 && !['the', 'is', 'of', 'in', 'to', 'and', 'for', 'how', 'what', 'can', 'you', 'me', 'a', 'an', 'on', 'with', 'this', 'that', 'give', 'show', 'explain', 'solve', 'find'].includes(w));
}

function matchTeachingSession(query, preferredSubjectId = null, preferredChapter = '') {
  const all = getAllSessions();
  if (!all.length) return null;
  const qLower = (query || '').toLowerCase().trim();
  if (!qLower) return null;
  const tokens = tokenizeQuery(qLower);
  const detectedType = detectQuestionType(qLower);

  let best = null;
  let bestScore = 0;

  all.forEach(session => {
    let score = 0;
    const kwList = Array.isArray(session.keywords) ? session.keywords : [];
    kwList.forEach(kw => {
      const k = String(kw).toLowerCase();
      if (k && qLower.includes(k)) score += 6;
    });

    const conceptLower = (session.concept || '').toLowerCase();
    const chapLower = (session.chapter || '').toLowerCase();
    const qTextLower = (session.question || '').toLowerCase();

    tokens.forEach(tok => {
      if (conceptLower.includes(tok)) score += 3;
      if (chapLower.includes(tok)) score += 2.5;
      if (qTextLower.includes(tok)) score += 1.5;
      if (kwList.some(k => String(k).toLowerCase().includes(tok))) score += 2;
    });

    if (preferredSubjectId && session.subjectId === preferredSubjectId) score += 1.5;
    if (preferredChapter && chapLower && (chapLower.includes(preferredChapter.toLowerCase()) || preferredChapter.toLowerCase().includes(chapLower))) {
      score += 2.5;
    }
    if (detectedType !== 'Board Standard' && (session.type || '').toLowerCase() === detectedType.toLowerCase()) {
      score += 2.5;
    }

    if (score > bestScore) {
      bestScore = score;
      best = session;
    }
  });

  // Honest threshold: never force an unrelated session onto a student's question
  if (!best || bestScore < 4.5) return null;
  return { session: best, score: bestScore, detectedType };
}

function getSessionsForContext(subjectId, chapter) {
  const all = getAllSessions();
  const sameSubject = all.filter(s => s.subjectId === subjectId);
  if (!sameSubject.length) return all.slice(0, 6);
  const chLower = (chapter || '').toLowerCase();
  const chMatches = sameSubject.filter(s =>
    s.chapter.toLowerCase() === chLower ||
    chLower.includes(s.chapter.toLowerCase()) ||
    s.chapter.toLowerCase().includes(chLower)
  );
  const rest = sameSubject.filter(s => !chMatches.includes(s));
  return [...chMatches, ...rest];
}

function resetBoardRevealState() {
  boardStepIndex = 0;
  boardPaused = false;
  boardShowHint = false;
  boardShowMistakes = false;
  boardShowSimpler = false;
  boardShowFinal = false;
  boardShowFollowup = false;
  boardShowHistory = false;
  boardShowCheckpointAnswer = false;
  boardShowCheckpoint = false;
}

function validateClientSession(s) {
  if (!s || typeof s !== 'object') return null;
  if (!s.concept || !Array.isArray(s.steps) || s.steps.length === 0) return null;
  return {
    ...s,
    prerequisites: Array.isArray(s.prerequisites) ? s.prerequisites : [],
    definitions: Array.isArray(s.definitions) ? s.definitions : [],
    examples: Array.isArray(s.examples) ? s.examples : [],
    given: Array.isArray(s.given) ? s.given : (s.given ? [String(s.given)] : []),
    concepts: Array.isArray(s.concepts) ? s.concepts : [],
    commonMistakes: Array.isArray(s.commonMistakes) ? s.commonMistakes : (Array.isArray(s.mistakes) ? s.mistakes : []),
    mistakes: Array.isArray(s.mistakes) ? s.mistakes : (Array.isArray(s.commonMistakes) ? s.commonMistakes : [])
  };
}

function openSessionOnBoard(session, originalQuery = '', switchTab = true) {
  if (!session) return;
  activeSession = session;
  activeOriginalQuery = originalQuery || '';
  boardUnmatchedQuery = '';
  boardBackendLoading = false;
  resetBoardRevealState();
  saveSessionToHistory(session, originalQuery);
  if (switchTab) activeStage = 'board';
  renderTeachingCanvas();
}

function getPYQData(subjectId, topic) {
  const root = window.LEARNMATE_PYQ_INDEX;
  if (!root || !root[subjectId]) return { available: false, note: 'No PYQ index data found for this subject.' };
  const sub = root[subjectId];
  if (!sub.available) return sub;
  const chapters = sub.chapters || {};
  const matchKey = Object.keys(chapters).find(k =>
    k.toLowerCase() === topic.toLowerCase() ||
    topic.toLowerCase().includes(k.toLowerCase()) ||
    k.toLowerCase().includes(topic.toLowerCase())
  );
  return {
    ...sub,
    matchedChapter: matchKey || null,
    chapterInfo: matchKey ? chapters[matchKey] : null
  };
}

function buildSimplerHint(step) {
  if (!step) return '';
  if (step.why) return `Simple breakdown: ${step.why}`;
  return 'Take this line one variable at a time and check the sign/unit before moving to the next step.';
}

function renderClassroomBoard(canvas) {
  const contextSessions = getSessionsForContext(activeSubject?.id, activeTopic || '');
  const history = loadSessionHistory();
  const pillsHTML = contextSessions.map(s => {
    const active = activeSession && activeSession.id === s.id && !boardUnmatchedQuery && !boardShowHistory;
    const shortLabel = `${s.chapter} · ${s.type === 'Actual PYQ' ? 'PYQ' : s.concept.split('(')[0].trim().slice(0, 22)}`;
    return `<button type="button" class="board-pill ${active ? 'active' : ''}" data-session-id="${escapeHTML(s.id)}">${escapeHTML(shortLabel)}</button>`;
  }).join('');

  const topToolbar = `
    <div class="board-toolbar-top">
      <div class="board-picker" aria-label="Prepared sessions for this subject">
        ${pillsHTML}
      </div>
      <button type="button" class="board-history-btn ${boardShowHistory ? 'active' : ''}" id="toggleHistoryBtn">
        History (${history.length})
      </button>
    </div>
  `;

  if (boardShowHistory) {
    const itemsHTML = history.length
      ? history.map((item, idx) => `
          <button type="button" class="board-history-item" data-history-idx="${idx}">
            <div>
              <strong>${escapeHTML(item.concept || item.chapter)}</strong>
              <small>${escapeHTML(item.chapter)} · ${escapeHTML(item.type || 'Session')}${item.originalQuery ? ` · "${escapeHTML(item.originalQuery.slice(0, 50))}"` : ''}</small>
            </div>
            <span class="source-badge ${item.type === 'Actual PYQ' ? 'is-pyq' : item.isCustomAI ? 'is-ai' : ''}">
              ${item.type === 'Actual PYQ' ? 'Actual PYQ' : item.isCustomAI ? 'AI-Generated' : 'Prepared'}
            </span>
          </button>
        `).join('')
      : `<p class="board-hidden-note">No session history yet. Open any prepared session or ask a question in the tutor chat.</p>`;
    canvas.innerHTML = `${topToolbar}
      <div class="lesson-block">
        <span class="lesson-kicker">Saved Locally in Browser</span>
        <h2>Recent Teaching Sessions</h2>
        <div class="board-history-list">${itemsHTML}</div>
      </div>`;
    return;
  }

  if (boardBackendLoading) {
    canvas.innerHTML = `${topToolbar}
      <div class="board-offline-card">
        <span class="source-badge is-ai">Generating Custom Session</span>
        <h2>Building a step-by-step board session…</h2>
        <p>Your question did not match an existing pre-made session, so LearnMate is requesting a structured Classroom Board session from your connected AI backend.</p>
        <div class="board-original-query"><strong>Your question:</strong> ${escapeHTML(boardUnmatchedQuery)}</div>
      </div>`;
    return;
  }

  if (boardUnmatchedQuery) {
    const pyq = getPYQData(activeSubject?.id, activeTopic || '');
    const suggestedBtns = contextSessions.slice(0, 3).map(s =>
      `<button type="button" class="board-ctrl-btn" data-session-id="${escapeHTML(s.id)}">Open: ${escapeHTML(s.concept)}</button>`
    ).join('');
    canvas.innerHTML = `${topToolbar}
      <div class="board-offline-card">
        <span class="source-badge">No Exact Pre-Made Session Found</span>
        <h2>Question saved on the board — live AI backend is offline</h2>
        <div class="board-original-query"><strong>Your original question:</strong> ${escapeHTML(boardUnmatchedQuery)}</div>
        <p>LearnMate does not fabricate fake AI solutions. Start the included backend (<code>node server.js</code>) with your server configuration in <code>.env</code> so Vanguard builds a full step-by-step Classroom lesson and saves it to History.</p>
        <div class="board-controls" style="border-bottom:none;margin-bottom:0;">
          ${suggestedBtns}
          ${pyq.available ? `<a class="board-ctrl-btn" href="${pyq.pdf}#page=${pyq.chapterInfo ? pyq.chapterInfo.page : 1}" target="_blank" rel="noopener">Open PYQ PDF ↗</a>` : ''}
        </div>
      </div>`;
    return;
  }

  const session = activeSession || contextSessions[0];
  if (!session) {
    canvas.innerHTML = `${topToolbar}<p class="board-hidden-note">No prepared sessions loaded. Ensure data/sessions-library.js is included.</p>`;
    return;
  }
  activeSession = session;

  const steps = Array.isArray(session.steps) ? session.steps : [];
  const totalSteps = steps.length;
  const clampedIdx = Math.max(0, Math.min(boardStepIndex, Math.max(totalSteps - 1, 0)));
  boardStepIndex = clampedIdx;
  const progressPct = totalSteps ? Math.round(((clampedIdx + 1) / totalSteps) * 100) : 100;

  const isActualPyq = session.type === 'Actual PYQ' || /^Actual PYQ/i.test(session.source || '');
  const isCustomAI = Boolean(session.isCustomAI);
  const badgeClass = isActualPyq ? 'is-pyq' : isCustomAI ? 'is-ai' : '';
  const badgeText = isActualPyq ? 'Actual PYQ' : isCustomAI ? 'AI-Generated · Saved' : 'Prepared Practice Pattern';

  const originalBanner = activeOriginalQuery && activeOriginalQuery.toLowerCase().trim() !== (session.question || '').toLowerCase().trim()
    ? `<div class="board-original-query"><strong>Your original question:</strong> ${escapeHTML(activeOriginalQuery)}<br><small>Matched closest prepared pattern: ${escapeHTML(session.chapter)} — ${escapeHTML(session.concept)}</small></div>`
    : '';

  const givenItems = Array.isArray(session.given) ? session.given : (session.given ? [session.given] : []);
  const conceptsList = Array.isArray(session.concepts) ? session.concepts : (session.concepts ? [session.concepts] : []);
  const mistakesList = Array.isArray(session.mistakes) ? session.mistakes : (session.mistakes ? [session.mistakes] : []);

  const visibleStepsHTML = steps.slice(0, clampedIdx + 1).map((st, i) => `
    <div class="board-step-card ${i === clampedIdx ? 'is-current' : ''}">
      <div class="board-step-head">
        <span class="board-step-num">STEP ${String(i + 1).padStart(2, '0')}</span>
        <h4 class="board-step-title">${escapeHTML(st.title || '')}</h4>
      </div>
      <p class="board-step-body">${escapeHTML(st.body || '')}</p>
      ${st.why ? `<div class="step-why"><strong>WHY</strong>${escapeHTML(st.why)}</div>` : ''}
      ${boardShowSimpler && i === clampedIdx ? `<div class="board-simpler-box">${escapeHTML(buildSimplerHint(st))}</div>` : ''}
    </div>
  `).join('');

  const remaining = Math.max(0, totalSteps - (clampedIdx + 1));

  canvas.innerHTML = `
    ${topToolbar}
    <div class="board-session-head">
      <span class="source-badge ${badgeClass}">${badgeText}</span>
      <span class="board-type-tag">${escapeHTML(session.chapter)} · ${escapeHTML(session.type || 'Board Standard')}</span>
    </div>
    <h2 class="board-session-title">${escapeHTML(session.concept)}</h2>
    <p class="board-source-line">${escapeHTML(session.source || 'Pre-built LearnMate teaching session')}</p>

    ${originalBanner}

    <div class="board-question-card">
      <span class="board-card-label">Question on Board</span>
      <p>${escapeHTML(session.question || '')}</p>
    </div>

    <div class="board-meta-grid">
      <div class="board-meta-box">
        <h3>Given Information</h3>
        <ul>${givenItems.map(g => `<li>${escapeHTML(g)}</li>`).join('')}</ul>
      </div>
      <div class="board-meta-box">
        <h3>What Is Being Asked</h3>
        <p>${escapeHTML(session.asked || '')}</p>
      </div>
    </div>

    ${conceptsList.length ? `
      <div class="board-concepts-box">
        <h3>Relevant Concepts &amp; Formulas</h3>
        <div class="board-concepts-list">
          ${conceptsList.map(c => `<span class="concept-chip">${escapeHTML(c)}</span>`).join('')}
        </div>
      </div>
    ` : ''}

    ${session.diagram ? `
      <div class="board-diagram">
        <span class="board-diagram-label">Visual / Diagram Structure</span>
        <pre>${escapeHTML(session.diagram)}</pre>
      </div>
    ` : ''}

    ${session.table && Array.isArray(session.table.headers) && Array.isArray(session.table.rows) && session.table.rows.length ? `
      <div class="board-table-wrap">
        <table class="board-table">
          <thead><tr>${session.table.headers.map(h => `<th>${escapeHTML(String(h))}</th>`).join('')}</tr></thead>
          <tbody>
            ${session.table.rows.map(row => `<tr>${(Array.isArray(row) ? row : []).map(cell => `<td>${escapeHTML(String(cell))}</td>`).join('')}</tr>`).join('')}
          </tbody>
        </table>
      </div>
    ` : ''}

    <div class="board-progress-row">
      <h3>Step-by-Step Working · ${clampedIdx + 1} of ${totalSteps} ${boardPaused ? '<span class="board-paused-badge">Paused</span>' : ''}</h3>
      <div class="board-progress-track" aria-hidden="true">
        <div class="board-progress-fill" style="width:${progressPct}%"></div>
      </div>
    </div>

    <div class="board-steps-list">
      ${visibleStepsHTML}
    </div>
    ${remaining > 0 ? `<p class="board-hidden-note">${remaining} more step${remaining > 1 ? 's' : ''} ready. Solve ahead in <strong>CLASSROOM BOARD</strong> first, then press <strong>Next Step</strong>.</p>` : ''}

    <div class="board-controls" role="toolbar" aria-label="Lesson progression controls">
      <button type="button" class="board-ctrl-btn" data-board-act="prev" ${clampedIdx === 0 ? 'disabled' : ''}>← Prev Step</button>
      <button type="button" class="board-ctrl-btn primary" data-board-act="next" ${clampedIdx >= totalSteps - 1 || boardPaused ? 'disabled' : ''}>Next Step →</button>
      <button type="button" class="board-ctrl-btn ${boardPaused ? 'active' : ''}" data-board-act="pause">${boardPaused ? 'Resume' : 'Pause'}</button>
      <button type="button" class="board-ctrl-btn ${boardShowSimpler ? 'active' : ''}" data-board-act="simpler">Simpler</button>
      <button type="button" class="board-ctrl-btn ${boardShowHint ? 'active' : ''}" data-board-act="hint">Hint</button>
      <button type="button" class="board-ctrl-btn ${boardShowMistakes ? 'active' : ''}" data-board-act="mistakes">Common Mistakes</button>
      <button type="button" class="board-ctrl-btn ${boardShowFinal ? 'active' : ''}" data-board-act="final">Final Answer</button>
      <button type="button" class="board-ctrl-btn ${boardShowFollowup ? 'active' : ''}" data-board-act="followup">Follow-Up</button>
      ${remaining > 0 ? `<button type="button" class="board-ctrl-btn" data-board-act="all">Reveal All</button>` : ''}
    </div>

    ${boardShowHint && session.hint ? `
      <div class="board-callout">
        <h4>Hint</h4>
        <p>${escapeHTML(session.hint)}</p>
      </div>
    ` : ''}

    ${boardShowMistakes && mistakesList.length ? `
      <div class="board-callout">
        <h4>Common Student Mistakes &amp; Traps</h4>
        <ul>${mistakesList.map(m => `<li>${escapeHTML(m)}</li>`).join('')}</ul>
      </div>
    ` : ''}

    ${boardShowFinal && session.finalAnswer ? `
      <div class="board-callout is-answer">
        <h4>Final Answer</h4>
        <p>${escapeHTML(session.finalAnswer)}</p>
      </div>
    ` : ''}

    ${session.checkpoint && session.checkpoint.prompt ? `
      <div class="board-checkpoint">
        <h4>Interactive Checkpoint</h4>
        <p>${escapeHTML(session.checkpoint.prompt)}</p>
        <button type="button" class="board-ctrl-btn ${boardShowCheckpointAnswer ? 'active' : ''}" data-board-act="checkpoint">
          ${boardShowCheckpointAnswer ? 'Hide Checkpoint Answer' : 'Check Answer'}
        </button>
        ${boardShowCheckpointAnswer && session.checkpoint.answer ? `<div class="checkpoint-answer-box">${escapeHTML(session.checkpoint.answer)}</div>` : ''}
      </div>
    ` : ''}

    ${boardShowFollowup && session.followup ? `
      <div class="board-callout">
        <h4>Follow-Up Competency Question</h4>
        <p>${escapeHTML(session.followup)}</p>
      </div>
    ` : ''}
  `;
}

function renderTeachingCanvas() {
  const canvas = $('#teachingCanvas');
  if (!canvas || !activeSubject) return;
  const kb = subjectKnowledge[activeSubject.id] || subjectKnowledge.maths;
  const mistakes = pickMistakes(activeSubject, activeTopic || activeSubject.name);
  const pyq = getPYQData(activeSubject.id, activeTopic || '');

  $$('.stage-tab').forEach(tab => {
    const active = tab.dataset.stage === activeStage;
    tab.classList.toggle('active', active);
    tab.setAttribute('aria-selected', String(active));
  });

  if (activeStage === 'notes') {
    renderChapterNotes(canvas, kb, mistakes);
    return;
  }

  if (activeStage === 'prepare') {
    canvas.innerHTML = `
      <div class="lesson-block">
        <span class="lesson-kicker">Step 01 · Common Mistakes First</span>
        <h2>Where students usually lose marks in ${escapeHTML(activeTopic || activeSubject.name)}</h2>
        <p>Spot these traps before reading a single worked example—this protects your method under exam pressure.</p>
        <ul class="lesson-list">
          ${mistakes.map((m, i) => `<li><b>${String(i + 1).padStart(2, '0')}</b><span>${escapeHTML(m)}</span></li>`).join('')}
        </ul>
      </div>

      <div class="lesson-block">
        <span class="lesson-kicker">Step 02 · Prerequisites</span>
        <h2>Check these foundations first</h2>
        <ul class="lesson-list">
          ${kb.prereqs.map((p, i) => `<li><b>P${i + 1}</b><span>${escapeHTML(p)}</span></li>`).join('')}
        </ul>
      </div>

      <div class="lesson-block">
        <span class="lesson-kicker">Step 03 · Purpose of the Concept</span>
        <h2>Why this chapter matters</h2>
        <p>${escapeHTML(kb.purpose)}</p>
        <div class="prompt-callout">
          <strong>My Notes Scratchpad Prompt</strong>
          <p>${escapeHTML(kb.challengePrompt)}</p>
        </div>
      </div>
    `;
    return;
  }

  if (activeStage === 'learn') {
    canvas.innerHTML = `
      <div class="lesson-block">
        <span class="lesson-kicker">Hinglish Teaching Approach</span>
        <h2>Build the concept from zero—not blind ratta</h2>
        <p>${escapeHTML(kb.hinglishTip)}</p>
      </div>

      <div class="lesson-block">
        <span class="lesson-kicker">Structured Solution &amp; Working Space</span>
        <h2>How to lay out ${escapeHTML(activeTopic || activeSubject.name)} cleanly</h2>
        <div class="formula-canvas">${escapeHTML(kb.equationNote)}</div>
      </div>

      <div class="lesson-block">
        <span class="lesson-kicker">Independent Thinking Rule</span>
        <h2>Attempt before peeking at answers</h2>
        <p>Open <strong>MY NOTES</strong> on the top right, write your own approach and rough calculations first, then diagnose exactly which step failed on the <strong>Classroom Board</strong>—never jump straight to a solution.</p>
      </div>
    `;
    return;
  }

  if (activeStage === 'pyq') {
    if (!pyq.available) {
      canvas.innerHTML = `
        <div class="lesson-block">
          <span class="lesson-kicker">Bundled PYQ Status</span>
          <h2>No PYQ PDF bundled for ${escapeHTML(activeSubject.name)}</h2>
          <p>${escapeHTML(pyq.note)}</p>
          <div class="pyq-honest-note">
            LearnMate does not fabricate or falsely claim previous-year question collections for English Communicative (101), Hindi Course B (085), or Artificial Intelligence (417). Use the official CBSE 2026–27 syllabus under <strong>PYQs</strong> or attach your own teacher notes optionally inside the composer.
          </div>
        </div>
      `;
      return;
    }

    const ch = pyq.chapterInfo;
    const typeChips = ch && ch.types && typeof ch.types === 'object'
      ? Object.entries(ch.types).map(([label, pg]) =>
          `<a class="pyq-chip" href="${pyq.pdf}#page=${pg}" target="_blank" rel="noopener">${escapeHTML(label)} · p.${pg} ↗</a>`
        ).join('')
      : `<a class="pyq-chip" href="${pyq.pdf}" target="_blank" rel="noopener">Open Full PYQ PDF ↗</a>`;

    const samplesHTML = ch && Array.isArray(ch.samples) && ch.samples.length
      ? ch.samples.map(s => `
          <div class="pyq-sample-card">
            <small>${escapeHTML(s.ref)}</small>
            <p>${escapeHTML(s.text)}</p>
          </div>
        `).join('')
      : '';

    canvas.innerHTML = `
      <div class="lesson-block">
        <span class="lesson-kicker">Indexed From Local PDF · 2022–2026</span>
        <h2>${escapeHTML(ch ? pyq.matchedChapter : pyq.title)}</h2>
        <div class="pyq-summary-strip">
          <div class="pyq-stat"><strong>${ch ? ch.questions : pyq.totalQuestions}</strong><span>${ch ? 'Chapter Qs' : 'Total Qs'}</span></div>
          <div class="pyq-stat"><strong>${pyq.sets}</strong><span>Paper Sets</span></div>
          <div class="pyq-stat"><strong>p.${ch ? ch.page : 1}</strong><span>PDF Start Page</span></div>
        </div>
        <div class="pyq-type-links">
          <a class="pyq-chip" href="${pyq.pdf}#page=${ch ? ch.page : 1}" target="_blank" rel="noopener">Open Chapter in PDF ↗</a>
          ${typeChips}
        </div>
        ${samplesHTML ? `<div style="margin-top:20px;"><span class="lesson-kicker">Extracted Sample Questions &amp; Marking Scheme</span>${samplesHTML}</div>` : ''}
        <div class="pyq-honest-note">${escapeHTML(pyq.note)}</div>
      </div>
    `;
    return;
  }

  canvas.innerHTML = `
    <div class="lesson-block">
      <span class="lesson-kicker">Mastery Progression · Unfamiliar Competency Target</span>
      <h2>Six-stage practice ladder for ${escapeHTML(activeTopic || activeSubject.name)}</h2>
      <p>Move upward only when you can solve the current stage independently in My Notes without peeking.</p>
      <div class="practice-ladder">
        <div class="practice-rung"><b>Stage 01</b><strong>NCERT Mastery</strong><p>Core definitions, solved examples, activities, and exact terminology.</p></div>
        <div class="practice-rung"><b>Stage 02</b><strong>Board-Level Standard</strong><p>2, 3, and 5 mark structured questions matching CBSE marking steps.</p></div>
        <div class="practice-rung"><b>Stage 03</b><strong>Competency-Based</strong><p>Unfamiliar real-world setups requiring concept selection before calculation.</p></div>
        <div class="practice-rung"><b>Stage 04</b><strong>Case-Based &amp; Application</strong><p>Data tables, passages, diagrams, and multi-part sub-questions.</p></div>
        <div class="practice-rung"><b>Stage 05</b><strong>Difficult Mixed Practice</strong><p>Combine this chapter with adjacent topics under timed exam conditions.</p></div>
        <div class="practice-rung"><b>Stage 06</b><strong>Weak-Area Revision</strong><p>Re-attempt every mistake logged in My Notes after 48 hours.</p></div>
      </div>
    </div>
  `;
}

function getBoardStorageKey() {
  const sid = activeSubject ? activeSubject.id : 'general';
  const ch = activeTopic ? activeTopic.toLowerCase().replace(/\s+/g, '_') : 'general';
  return `lm-board-${sid}-${ch}`;
}

function updateBoardMeta() {
  const ta = $('#boardTextarea');
  const count = $('#boardCharCount');
  if (ta && count) count.textContent = `${ta.value.length} chars`;
}

function loadBoardForChapter() {
  const ta = $('#boardTextarea');
  const label = $('#boardChapterLabel');
  if (!ta) return;
  ta.value = localStorage.getItem(getBoardStorageKey()) || '';
  if (label) label.textContent = activeTopic ? `Classroom Board · ${activeTopic}` : 'Classroom Board';
  updateBoardMeta();
}

function toggleBoard(forceOpen) {
  const drawer = $('#classroomBoard');
  const backdrop = $('#boardBackdrop');
  const btn = $('#openBoardBtn');
  if (!drawer || !backdrop || !btn) return;
  const open = typeof forceOpen === 'boolean' ? forceOpen : !drawer.classList.contains('open');
  if (open) {
    backdrop.hidden = false;
    requestAnimationFrame(() => {
      drawer.classList.add('open');
      backdrop.classList.add('open');
    });
    drawer.setAttribute('aria-hidden', 'false');
    btn.setAttribute('aria-expanded', 'true');
    setTimeout(() => $('#boardTextarea')?.focus(), 180);
  } else {
    drawer.classList.remove('open');
    backdrop.classList.remove('open');
    drawer.setAttribute('aria-hidden', 'true');
    btn.setAttribute('aria-expanded', 'false');
    setTimeout(() => { backdrop.hidden = true; }, 280);
  }
}

function updateChatSuggestionsForSubject(subjectId) {
  const box = $('#chatSuggestions');
  if (!box) return;
  const map = {
    maths: ['Prove root 5 is irrational', 'Show AP sum formula problem', 'Hint'],
    science: ['Balance chemical equation Fe + H2O', 'Mirror formula sign convention', 'Common mistakes'],
    sst: ['European unification PYQ', 'Functions of political parties', 'Formal credit case study'],
    english: ['Reported speech rules question', 'Reading comprehension inference', 'Hint'],
    hindi: ['Samas vigrah examples', 'Next step', 'Common mistakes'],
    ai: ['Confusion matrix precision recall', 'AI project cycle 4Ws', 'Hint']
  };
  const chips = map[subjectId] || ['Next step', 'Hint', 'Common mistakes'];
  box.innerHTML = chips.map(c => `<button type="button" data-prompt="${escapeHTML(c)}">${escapeHTML(c)}</button>`).join('');
}

function openTutor(topic) {
  if (!activeSubject) return;
  activeTopic = topic;
  activeStage = 'notes';
  attachedFiles = [];
  boardUnmatchedQuery = '';
  boardBackendLoading = false;

  const ctxSessions = getSessionsForContext(activeSubject.id, topic);
  activeSession = ctxSessions[0] || null;
  activeOriginalQuery = '';
  resetBoardRevealState();

  if ($('#classroomSubject')) $('#classroomSubject').textContent = activeSubject.name;
  if ($('#classroomChapter')) $('#classroomChapter').textContent = topic;
  if ($('#tutorTitle')) $('#tutorTitle').textContent = topic;
  if ($('#chatChapter')) $('#chatChapter').textContent = `${activeSubject.name} · ${topic}`;
  conversationHistory = [];
  window.LearnMateBackend.checkHealth();
  if ($('#uploadedFiles')) $('#uploadedFiles').innerHTML = '';

  updateChatSuggestionsForSubject(activeSubject.id);

  const messages = $('#chatMessages');
  if (messages) {
    const opening = activeSession
      ? `Opened <strong>${escapeHTML(activeSession.concept)}</strong> on the <strong>Classroom Board</strong>. Follow Step 1, or type any question here and I’ll load the closest teaching session onto the board.`
      : `Ready to study <strong>${escapeHTML(topic)}</strong>. Type any question here to search the pre-made session library.`;
    messages.innerHTML = `
      <div class="message tutor-message">
        <div class="bubble">
          <p>${opening}</p>
          <small>Chat = doubts &amp; commands · Board = step-by-step teaching</small>
        </div>
      </div>
    `;
  }

  loadBoardForChapter();
  renderTeachingCanvas();
  showPage('tutor');
}

function handleBoardCommand(lower) {
  if (!activeSession) return null;
  const total = (activeSession.steps || []).length;
  if (/^(next|next step|continue|aage|proceed)/.test(lower)) {
    boardPaused = false;
    if (boardStepIndex < total - 1) {
      boardStepIndex += 1;
      activeStage = 'board';
      renderTeachingCanvas();
      return `Moved to Step ${boardStepIndex + 1} of ${total} on the Classroom Board. Read the WHY box carefully before continuing.`;
    }
    return `You are already on the final step (${total}/${total}). Try toggling Final Answer or Follow-Up on the Classroom Board.`;
  }
  if (/^(prev|previous|back step)/.test(lower)) {
    boardStepIndex = Math.max(0, boardStepIndex - 1);
    activeStage = 'board';
    renderTeachingCanvas();
    return `Back to Step ${boardStepIndex + 1} of ${total} on the Classroom Board.`;
  }
  if (/^pause/.test(lower)) {
    boardPaused = true;
    activeStage = 'board';
    renderTeachingCanvas();
    return 'Lesson paused on the Classroom Board. Take your time in My Notes and type "continue" or press Resume when ready.';
  }
  if (/^(resume|unpause)/.test(lower)) {
    boardPaused = false;
    activeStage = 'board';
    renderTeachingCanvas();
    return 'Resumed! Press Next Step whenever you are ready.';
  }
  if (/\bhint\b/.test(lower)) {
    boardShowHint = true;
    activeStage = 'board';
    renderTeachingCanvas();
    return 'Hint revealed on the Classroom Board. Try applying it before looking at the next step.';
  }
  if (/simpler|easy|simple explanation/.test(lower)) {
    boardShowSimpler = true;
    activeStage = 'board';
    renderTeachingCanvas();
    return 'Added a simpler breakdown under the active step on the Classroom Board.';
  }
  if (/mistake|trap/.test(lower)) {
    boardShowMistakes = true;
    activeStage = 'board';
    renderTeachingCanvas();
    return 'Common student mistakes revealed on the Classroom Board.';
  }
  if (/final answer|show answer/.test(lower)) {
    boardShowFinal = true;
    activeStage = 'board';
    renderTeachingCanvas();
    return 'Final answer revealed on the Classroom Board. Check your working line by line.';
  }
  if (/follow[\s-]?up|next question|practice question/.test(lower)) {
    boardShowFollowup = true;
    activeStage = 'board';
    renderTeachingCanvas();
    return 'Follow-up competency question revealed on the Classroom Board. Attempt it in My Notes!';
  }
  return null;
}

function sendChat(q) {
  const clean = q.trim();
  if (!clean) return;
  addMessage(clean, 'user');
  if ($('#chatInput')) $('#chatInput').value = '';
  addMessage('Opening the dedicated **Classroom** so Vanguard can teach this step by step on the main board…', 'tutor');
  openClassroom(activeTopic, clean);
}

/* ==========================================================================
   CHAPTER NOTES (Permanent Reference)
   ========================================================================== */
function renderChapterNotes(canvas, kb, mistakes) {
  const chSessions = getSessionsForContext(activeSubject?.id, activeTopic || '');
  const primary = chSessions[0] || null;
  const defs = (primary && Array.isArray(primary.concepts) ? primary.concepts : []).slice(0, 6);

  const examplesHTML = chSessions.slice(0, 3).map(s => `
    <div class="notes-ref-card">
      <div class="board-session-head">
        <span class="source-badge ${s.type === 'Actual PYQ' ? 'is-pyq' : ''}">${s.type === 'Actual PYQ' ? 'Actual PYQ' : 'Reference Pattern'}</span>
        <span class="board-type-tag">${escapeHTML(s.chapter)} · ${escapeHTML(s.type || 'Board Standard')}</span>
      </div>
      <h3>${escapeHTML(s.concept)}</h3>
      <p><strong>Question:</strong> ${escapeHTML(s.question)}</p>
      ${s.finalAnswer ? `<p><strong>Key Result:</strong> ${escapeHTML(s.finalAnswer)}</p>` : ''}
      <button type="button" class="board-ctrl-btn" data-open-cr-session="${escapeHTML(s.id)}">Open in Classroom →</button>
    </div>
  `).join('');

  canvas.innerHTML = `
    <div class="notes-open-cr-bar">
      <p><strong>Chapter Notes</strong> holds permanent definitions, formulas, and key questions. Want a fresh live lesson taught step by step by Vanguard?</p>
      <button type="button" class="btn btn-solid" id="notesEnterClassroomBtn">Enter Classroom →</button>
    </div>

    <div class="lesson-block">
      <span class="lesson-kicker">Core Purpose &amp; Intuition</span>
      <h2>${escapeHTML(activeTopic || activeSubject.name)} — Permanent Reference Notes</h2>
      <p>${escapeHTML(kb.purpose)}</p>
      <div class="formula-canvas">${escapeHTML(kb.equationNote)}</div>
    </div>

    <div class="lesson-block">
      <span class="lesson-kicker">Definitions &amp; Key Formulas</span>
      <h2>Keep these at your fingertips</h2>
      <div class="board-concepts-list">
        ${defs.length ? defs.map(c => `<span class="concept-chip">${escapeHTML(c)}</span>`).join('') : kb.prereqs.map(p => `<span class="concept-chip">${escapeHTML(p)}</span>`).join('')}
      </div>
    </div>

    <div class="lesson-block">
      <span class="lesson-kicker">Important Reference Questions &amp; Examples</span>
      <h2>Key patterns for ${escapeHTML(activeSubject.name)}</h2>
      ${examplesHTML}
    </div>

    <div class="lesson-block">
      <span class="lesson-kicker">Exam Traps to Remember</span>
      <h2>Common Mistakes</h2>
      <ul class="lesson-list">
        ${mistakes.map((m, i) => `<li><b>${String(i + 1).padStart(2, '0')}</b><span>${escapeHTML(m)}</span></li>`).join('')}
      </ul>
    </div>
  `;
}

/* ==========================================================================
   DEDICATED FULL-PAGE DIGITAL CLASSROOM (#page-classroom)
   Vanguard FIRST (fresh dynamic lesson) · Prepared Sessions as FALLBACK
   ========================================================================== */

function addClassroomMessage(text, who = 'tutor') {
  const box = $('#crChatMessages');
  if (!box) return;
  const div = document.createElement('div');
  div.className = `message ${who === 'user' ? 'user-message' : 'tutor-message'}`;
  const formatted = escapeHTML(text).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  div.innerHTML = `<div class="bubble"><p>${formatted}</p></div>`;
  box.appendChild(div);
  box.scrollTop = box.scrollHeight;
}

function updateClassroomSuggestions(subjectId) {
  const box = $('#crChatSuggestions');
  if (!box) return;
  const map = {
    maths: ['Teach me the Fundamental Theorem of Arithmetic', 'Explain quadratic discriminant & nature of roots', 'Give me a competency question'],
    science: ['Teach me how to balance chemical equations from basics', 'Explain spherical mirror sign convention', 'Why does pH matter in daily life?'],
    sst: ['Teach me the unification of Europe', 'Explain functions of political parties', 'Formal vs informal credit case study'],
    english: ['Teach me reported speech rules from basics', 'How to solve reading inference questions'],
    hindi: ['समास और समास-विग्रह को उदाहरण सहित समझाइए', 'Board mistakes in Hindi grammar'],
    ai: ['Teach me Confusion Matrix, Precision and Recall', 'Explain AI Project Cycle 4Ws with an example']
  };
  const chips = map[subjectId] || ['Teach me this chapter from basics', 'Give me a checkpoint question'];
  box.innerHTML = chips.map(c => `<button type="button" data-cr-prompt="${escapeHTML(c)}">${escapeHTML(c)}</button>`).join('');
}

function renderClassroomNav() {
  const nav = $('#crLessonNav');
  if (!nav) return;
  const history = loadSessionHistory();
  const ctxSessions = getSessionsForContext(activeSubject?.id, activeTopic || '').slice(0, 5);

  const pills = ctxSessions.map(s => {
    const isActive = activeSession && activeSession.id === s.id && !boardShowHistory && !boardUnmatchedQuery;
    const lbl = s.chapter.slice(0, 18) + (s.type === 'Actual PYQ' ? ' · PYQ' : '');
    return `<button type="button" class="board-pill ${isActive ? 'active' : ''}" data-cr-session-id="${escapeHTML(s.id)}">${escapeHTML(lbl)}</button>`;
  }).join('');

  nav.innerHTML = `
    <span class="board-type-tag" style="margin-right:4px;">Fallback &amp; Saved:</span>
    ${pills}
    <button type="button" class="board-history-btn ${boardShowHistory ? 'active' : ''}" id="crToggleHistoryBtn">History (${history.length})</button>
  `;
}

function renderClassroomStage() {
  const stage = $('#classroomStage');
  if (!stage) return;
  renderClassroomNav();

  if (boardShowHistory) {
    const history = loadSessionHistory();
    const list = history.length
      ? history.map((item, idx) => `
          <button type="button" class="board-history-item" data-cr-hist-idx="${idx}">
            <div>
              <strong>${escapeHTML(item.concept || item.chapter)}</strong>
              <small>${escapeHTML(item.chapter)} · ${escapeHTML(item.type || 'Lesson')}${item.originalQuery ? ` · "${escapeHTML(item.originalQuery.slice(0, 50))}"` : ''}</small>
            </div>
            <span class="source-badge ${item.isCustomAI ? 'is-ai' : item.type === 'Actual PYQ' ? 'is-pyq' : ''}">
              ${item.isCustomAI ? 'Vanguard' : item.type === 'Actual PYQ' ? 'Actual PYQ' : 'Fallback'}
            </span>
          </button>
        `).join('')
      : `<p class="board-hidden-note">No saved classroom lessons yet. Ask Vanguard a question to start.</p>`;
    stage.innerHTML = `
      <div class="lesson-block">
        <span class="lesson-kicker">Saved Locally in Browser</span>
        <h2>Classroom Lesson History</h2>
        <div class="board-history-list">${list}</div>
      </div>`;
    return;
  }

  if (boardBackendLoading) {
    stage.innerHTML = `
      <div class="board-offline-card">
        <span class="source-badge is-ai">VANGUARD — YOUR AI TUTOR</span>
        <h2>VANGUARD IS THINKING...</h2>
        <p>Vanguard is structuring prerequisites, WHY-before-HOW intuition, definitions, NCERT/board/competency examples, step-by-step working, and a checkpoint for your question.</p>
        <div class="board-original-query"><strong>Topic requested:</strong> ${escapeHTML(boardUnmatchedQuery)}</div>
      </div>`;
    return;
  }

  const session = validateClientSession(activeSession);
  if (!session) {
    const pyq = getPYQData(activeSubject?.id, activeTopic || '');
    stage.innerHTML = `
      ${boardFallbackBanner ? `<div class="cr-fallback-banner"><strong>Notice:</strong> ${escapeHTML(boardFallbackBanner)}</div>` : ''}
      <div class="board-offline-card">
        <span class="source-badge">Digital Classroom Ready</span>
        <h2>Ask Vanguard to teach any Class 10 CBSE topic</h2>
        <p>Type a question in the chat rail on the right — for example, <strong>"Teach me the Fundamental Theorem of Arithmetic"</strong> — or pick a fallback prepared session from the bar above.</p>
        ${pyq.available ? `<a class="board-ctrl-btn" href="${pyq.pdf}#page=${pyq.chapterInfo ? pyq.chapterInfo.page : 1}" target="_blank" rel="noopener">Open PYQ PDF ↗</a>` : ''}
      </div>`;
    return;
  }

  const steps = session.steps || [];
  const totalSteps = steps.length;
  boardStepIndex = Math.max(0, Math.min(boardStepIndex, Math.max(totalSteps - 1, 0)));
  const progressPct = totalSteps ? Math.round(((boardStepIndex + 1) / totalSteps) * 100) : 100;
  const isFullscreen = $('#classroomShell')?.classList.contains('is-fullscreen');

  const isActualPyq = session.type === 'Actual PYQ' || /^Actual PYQ/i.test(session.source || '');
  const isAI = Boolean(session.isCustomAI);
  const badgeClass = isActualPyq ? 'is-pyq' : isAI ? 'is-ai' : '';
  const badgeLabel = isActualPyq ? 'Actual PYQ' : isAI ? 'Vanguard Lesson · Live' : 'Prepared Fallback Session';

  const visibleStepsHTML = steps.slice(0, boardStepIndex + 1).map((st, i) => `
    <div class="board-step-card ${i === boardStepIndex ? 'is-current' : ''}">
      <div class="board-step-head">
        <span class="board-step-num">STEP ${String(i + 1).padStart(2, '0')}</span>
        <h4 class="board-step-title">${escapeHTML(st.title || '')}</h4>
      </div>
      <p class="board-step-body">${escapeHTML(st.body || '')}</p>
      ${st.why ? `<div class="step-why"><strong>WHY</strong>${escapeHTML(st.why)}</div>` : ''}
    </div>
  `).join('');

  const mistakesList = session.commonMistakes || session.mistakes || [];

  stage.innerHTML = `
    ${boardFallbackBanner ? `<div class="cr-fallback-banner"><strong>Fallback Active:</strong> ${escapeHTML(boardFallbackBanner)}</div>` : ''}

    <div class="board-session-head">
      <span class="source-badge ${badgeClass}">${badgeLabel}</span>
      <span class="board-type-tag">${escapeHTML(session.chapter)} · ${escapeHTML(session.type || 'Lesson')}</span>
    </div>
    <h2 class="board-session-title">${escapeHTML(session.concept)}</h2>
    <p class="board-source-line">${escapeHTML(/gemini/i.test(session.source || '') ? 'VANGUARD — YOUR AI TUTOR' : (session.source || ''))}</p>

    ${activeOriginalQuery && activeOriginalQuery.toLowerCase().trim() !== (session.question || '').toLowerCase().trim()
      ? `<div class="board-original-query"><strong>Your prompt:</strong> ${escapeHTML(activeOriginalQuery)}</div>` : ''}

    ${session.explanation ? `
      <div class="cr-why-first">
        <h3>Why This Matters (Before How)</h3>
        <p>${escapeHTML(session.explanation)}</p>
      </div>` : ''}

    ${session.prerequisites && session.prerequisites.length ? `
      <div class="board-concepts-box">
        <h3>Prerequisites</h3>
        <div class="board-concepts-list">${session.prerequisites.map(p => `<span class="concept-chip">${escapeHTML(p)}</span>`).join('')}</div>
      </div>` : ''}

    ${session.definitions && session.definitions.length ? `
      <div class="cr-defs-grid">
        ${session.definitions.map(d => `<div class="cr-def-card"><strong>${escapeHTML(d.term)}</strong><span>${escapeHTML(d.meaning)}</span></div>`).join('')}
      </div>` : ''}

    <div class="board-question-card">
      <span class="board-card-label">Core Focus / Question</span>
      <p>${escapeHTML(session.question || '')}</p>
    </div>

    ${(session.given && session.given.length) || session.asked ? `
      <div class="board-meta-grid">
        <div class="board-meta-box">
          <h3>Given</h3>
          <ul>${(session.given || []).map(g => `<li>${escapeHTML(g)}</li>`).join('')}</ul>
        </div>
        <div class="board-meta-box">
          <h3>Asked</h3>
          <p>${escapeHTML(session.asked || '')}</p>
        </div>
      </div>` : ''}

    ${session.concepts && session.concepts.length ? `
      <div class="board-concepts-box">
        <h3>Key Formulas &amp; Rules</h3>
        <div class="board-concepts-list">${session.concepts.map(c => `<span class="concept-chip">${escapeHTML(c)}</span>`).join('')}</div>
      </div>` : ''}

    ${session.diagram ? `
      <div class="board-diagram">
        <span class="board-diagram-label">Visual Diagram / Structure</span>
        <pre>${escapeHTML(session.diagram)}</pre>
      </div>` : ''}

    ${session.table && Array.isArray(session.table.headers) && Array.isArray(session.table.rows) ? `
      <div class="board-table-wrap">
        <table class="board-table">
          <thead><tr>${session.table.headers.map(h => `<th>${escapeHTML(h)}</th>`).join('')}</tr></thead>
          <tbody>${session.table.rows.map(r => `<tr>${r.map(c => `<td>${escapeHTML(c)}</td>`).join('')}</tr>`).join('')}</tbody>
        </table>
      </div>` : ''}

    <div class="board-progress-row">
      <h3>Interactive Lesson Steps · ${boardStepIndex + 1} of ${totalSteps} ${boardPaused ? '<span class="board-paused-badge">Paused</span>' : ''}</h3>
      <div class="board-progress-track"><div class="board-progress-fill" style="width:${progressPct}%"></div></div>
    </div>

    <div class="board-steps-list">${visibleStepsHTML}</div>

    <div class="board-controls" role="toolbar" aria-label="Interactive classroom controls">
      <button type="button" class="board-ctrl-btn" data-cr-act="prev" ${boardStepIndex === 0 ? 'disabled' : ''}>Previous Step</button>
      <button type="button" class="board-ctrl-btn primary" data-cr-act="next" ${boardStepIndex >= totalSteps - 1 || boardPaused ? 'disabled' : ''}>Next Step</button>
      <button type="button" class="board-ctrl-btn ${boardShowHint ? 'active' : ''}" data-cr-act="hint">Hint</button>
      <button type="button" class="board-ctrl-btn ${boardPaused ? 'active' : ''}" data-cr-act="pause">${boardPaused ? 'Resume' : 'Pause'}</button>
      <button type="button" class="board-ctrl-btn ${boardShowFinal ? 'active' : ''}" data-cr-act="final">Show Final Answer</button>
      <button type="button" class="board-ctrl-btn ${boardShowMistakes ? 'active' : ''}" data-cr-act="mistakes">Common Mistakes</button>
      <button type="button" class="board-ctrl-btn ${boardShowCheckpoint ? 'active' : ''}" data-cr-act="checkpoint">Checkpoint</button>
      <button type="button" class="board-ctrl-btn" data-cr-act="notes">My Notes</button>
      <button type="button" class="board-ctrl-btn" data-cr-act="fullscreen">${isFullscreen ? 'Exit Fullscreen' : 'Fullscreen'}</button>
    </div>

    ${boardShowHint && session.hint ? `
      <div class="board-callout"><h4>Hint</h4><p>${escapeHTML(session.hint)}</p></div>` : ''}

    ${boardShowMistakes && mistakesList.length ? `
      <div class="board-callout"><h4>Common Mistakes</h4><ul>${mistakesList.map(m => `<li>${escapeHTML(m)}</li>`).join('')}</ul></div>` : ''}

    ${boardShowCheckpoint && session.checkpoint && session.checkpoint.prompt ? `
      <div class="board-checkpoint">
        <h4>Checkpoint — Test Your Understanding</h4>
        <p>${escapeHTML(session.checkpoint.prompt)}</p>
        <button type="button" class="board-ctrl-btn ${boardShowCheckpointAnswer ? 'active' : ''}" data-cr-act="checkpoint-ans">
          ${boardShowCheckpointAnswer ? 'Hide Answer' : 'Reveal Checkpoint Answer'}
        </button>
        ${boardShowCheckpointAnswer && session.checkpoint.answer ? `<div class="checkpoint-answer-box">${escapeHTML(session.checkpoint.answer)}</div>` : ''}
      </div>` : ''}

    ${boardShowFinal && session.finalAnswer ? `
      <div class="board-callout is-answer"><h4>Final Answer</h4><p>${escapeHTML(session.finalAnswer)}</p></div>` : ''}

    ${session.examples && session.examples.length ? `
      <div style="margin-top:18px;">
        <span class="lesson-kicker">Worked Examples · NCERT, Board &amp; Competency</span>
        <div class="cr-examples-grid">
          ${session.examples.map(ex => `
            <div class="cr-example-card">
              <h4>${escapeHTML(ex.title)}</h4>
              <p><strong>Q:</strong> ${escapeHTML(ex.problem)}</p>
              <p class="ex-sol"><strong>Solution:</strong> ${escapeHTML(ex.solution)}</p>
            </div>`).join('')}
        </div>
      </div>` : ''}

    ${session.followup ? `
      <div class="board-callout" style="margin-top:12px;">
        <h4>Follow-Up Competency Question</h4>
        <p>${escapeHTML(session.followup)}</p>
      </div>` : ''}
  `;
}

function openClassroom(topic = null, autoQuery = '') {
  if (!activeSubject) activeSubject = subjects[0];
  if (topic) activeTopic = topic;
  if (!activeTopic) activeTopic = 'General';

  $('#crSubject').textContent = activeSubject.name;
  $('#crChapter').textContent = activeTopic;
  $('#crChatSubtitle').textContent = `${activeSubject.name} · ${activeTopic}`;
  $('#crModeLabel').textContent = selectedLanguage === 'hindi' ? 'Hindi' : selectedLanguage === 'english' ? 'English' : 'Hinglish';

  updateClassroomSuggestions(activeSubject.id);
  loadBoardForChapter();
  window.LearnMateBackend.checkHealth();

  if (!$('#crChatMessages').children.length) {
    addClassroomMessage(`Welcome to the **${activeSubject.name}** Classroom. Ask me to teach any concept fresh—Vanguard generates live step-by-step lessons with prerequisites, WHY-before-HOW intuition, examples, and checkpoints.`, 'tutor');
  }

  renderClassroomStage();
  showPage('classroom');

  if (autoQuery) {
    askClassroomTutor(autoQuery);
  }
}

function toggleClassroomFullscreen() {
  const shell = $('#classroomShell');
  if (!shell) return;
  const entering = !shell.classList.contains('is-fullscreen');
  shell.classList.toggle('is-fullscreen', entering);
  if (entering && document.documentElement.requestFullscreen) {
    document.documentElement.requestFullscreen().catch(() => {});
  } else if (!entering && document.fullscreenElement && document.exitFullscreen) {
    document.exitFullscreen().catch(() => {});
  }
  const topBtn = $('#crFullscreenBtn');
  if (topBtn) topBtn.textContent = entering ? 'Exit Fullscreen' : 'Fullscreen';
  renderClassroomStage();
}

function fallbackToPreparedSession(query, reasonText) {
  const match = matchTeachingSession(query, activeSubject?.id, activeTopic || '');
  if (match && match.session) {
    activeSession = validateClientSession(match.session);
    activeOriginalQuery = query;
    boardFallbackBanner = `${reasonText} Loaded closest prepared fallback session instead.`;
    boardUnmatchedQuery = '';
    resetBoardRevealState();
    renderClassroomStage();
    addClassroomMessage(`${reasonText} I loaded the closest prepared fallback lesson (**${match.session.concept}**) on the teaching board.`, 'tutor');
  } else {
    activeSession = null;
    boardUnmatchedQuery = query;
    boardFallbackBanner = `${reasonText} No matching prepared fallback session exists for this exact question.`;
    renderClassroomStage();
    addClassroomMessage(`${reasonText} No exact prepared fallback session matched this question.`, 'tutor');
  }
}

function askClassroomTutor(q) {
  const clean = (q || '').trim();
  if (!clean) return;
  addClassroomMessage(clean, 'user');
  if ($('#crChatInput')) $('#crChatInput').value = '';

  const lower = clean.toLowerCase();
  if (activeSession) {
    const total = (activeSession.steps || []).length;
    if (/^(next|next step|continue|aage)/.test(lower)) {
      boardPaused = false;
      boardStepIndex = Math.min(total - 1, boardStepIndex + 1);
      renderClassroomStage();
      addClassroomMessage(`Moved to Step ${boardStepIndex + 1} of ${total}.`, 'tutor');
      return;
    }
    if (/^(prev|previous|previous step)/.test(lower)) {
      boardStepIndex = Math.max(0, boardStepIndex - 1);
      renderClassroomStage();
      addClassroomMessage(`Back to Step ${boardStepIndex + 1} of ${total}.`, 'tutor');
      return;
    }
    if (/^pause/.test(lower)) {
      boardPaused = true;
      renderClassroomStage();
      addClassroomMessage('Lesson paused. Use My Notes anytime and press Resume when ready.', 'tutor');
      return;
    }
    if (/^resume/.test(lower)) {
      boardPaused = false;
      renderClassroomStage();
      addClassroomMessage('Resumed! Click Next Step when ready.', 'tutor');
      return;
    }
    if (/^hint$/.test(lower)) {
      boardShowHint = true;
      renderClassroomStage();
      addClassroomMessage('Hint revealed on the teaching board.', 'tutor');
      return;
    }
    if (/^checkpoint$/.test(lower)) {
      boardShowCheckpoint = true;
      renderClassroomStage();
      addClassroomMessage('Checkpoint opened on the teaching board. Try it before revealing the answer!', 'tutor');
      return;
    }
    if (/^(common mistakes|mistakes)$/.test(lower)) {
      boardShowMistakes = true;
      renderClassroomStage();
      addClassroomMessage('Common mistakes revealed on the teaching board.', 'tutor');
      return;
    }
    if (/^(show final answer|final answer)$/.test(lower)) {
      boardShowFinal = true;
      renderClassroomStage();
      addClassroomMessage('Final answer revealed on the teaching board.', 'tutor');
      return;
    }
  }

  crConversationHistory.push({ role: 'user', text: clean });
  boardShowHistory = false;
  boardFallbackBanner = '';

  // GEMINI FIRST — Prepared sessions are strictly fallback when Gemini is unavailable
  if (!window.LearnMateBackend.isConnected()) {
    const why = backendHealth.ok && !backendHealth.geminiConfigured
      ? 'Vanguard is not configured on the server yet.'
      : 'Vanguard is currently offline.';
    fallbackToPreparedSession(clean, why);
    return;
  }

  boardBackendLoading = true;
  boardUnmatchedQuery = clean;
  setVanguardStatus('thinking');
  renderClassroomStage();

  Promise.all((crAttachedFiles || []).map(readFileForBackend))
    .then(encodedAttachments => window.LearnMateBackend.send({
      mode: 'generate_lesson',
      subject: activeSubject ? activeSubject.name : null,
      subjectId: activeSubject ? activeSubject.id : null,
      chapter: activeTopic,
      language: selectedLanguage,
      message: clean,
      detectedType: detectQuestionType(clean),
      history: crConversationHistory.slice(-8),
      activeSession: activeSession ? { concept: activeSession.concept, chapter: activeSession.chapter, question: activeSession.question } : null,
      attachments: encodedAttachments,
      boardNotes: $('#boardTextarea')?.value || ''
    }))
    .then(res => {
      boardBackendLoading = false;
      crConversationHistory.push({ role: 'model', text: res.text });
      const validated = validateClientSession(res.session);
      if (validated) {
        activeSession = {
          ...validated,
          isCustomAI: true,
          source: validated.source && !/gemini/i.test(validated.source) ? validated.source : 'VANGUARD — YOUR AI TUTOR'
        };
        activeOriginalQuery = clean;
        boardUnmatchedQuery = '';
        boardFallbackBanner = '';
        resetBoardRevealState();
        saveSessionToHistory(activeSession, clean);
        setVanguardStatus('online');
        renderClassroomStage();
        addClassroomMessage(res.text, 'tutor');
      } else {
        setVanguardStatus('error');
        fallbackToPreparedSession(clean, 'Vanguard returned an incomplete lesson structure.');
      }
      if (res.connected) speak(res.text);
    })
    .catch(err => {
      boardBackendLoading = false;
      setVanguardStatus('error');
      fallbackToPreparedSession(clean, `Vanguard connection error: ${err.message}.`);
    });
}


/* Boot */
initTheme();
renderSubjectRows();
renderMaterials();
setupVoice();
applyLanguage(selectedLanguage);
observeReveals();
updateScrollEffects();
window.LearnMateBackend.checkHealth();

$('#quoteTwoNext')?.addEventListener('click', () => {
  const theme = document.documentElement.getAttribute('data-theme') || 'dark';
  const list = (themeQuotes[theme] || themeQuotes.dark).items;
  quoteTwoIdx = (quoteTwoIdx + 1) % list.length;
  setQuoteSlot($('#quoteTwo'), $('#quoteTwoAuthor'), $('#quoteTwoNext'), list[quoteTwoIdx], quoteTwoIdx, list.length, true);
});

$('#quoteThreeNext')?.addEventListener('click', () => {
  const theme = document.documentElement.getAttribute('data-theme') || 'dark';
  const list = (themeQuotes[theme] || themeQuotes.dark).items;
  quoteThreeIdx = (quoteThreeIdx + 1) % list.length;
  setQuoteSlot($('#quoteThree'), $('#quoteThreeAuthor'), $('#quoteThreeNext'), list[quoteThreeIdx], quoteThreeIdx, list.length, true);
});

document.addEventListener('click', e => {
  const tab = e.target.closest('.stage-tab');
  if (tab) {
    activeStage = tab.dataset.stage;
    renderTeachingCanvas();
  }
});

$('#openBoardBtn')?.addEventListener('click', () => toggleBoard());
$('#closeBoardBtn')?.addEventListener('click', () => toggleBoard(false));
$('#boardBackdrop')?.addEventListener('click', () => toggleBoard(false));
$('#clearBoardBtn')?.addEventListener('click', () => {
  const ta = $('#boardTextarea');
  if (!ta) return;
  ta.value = '';
  localStorage.removeItem(getBoardStorageKey());
  updateBoardMeta();
  toast('Classroom Board cleared.');
});
$('#boardTextarea')?.addEventListener('input', e => {
  localStorage.setItem(getBoardStorageKey(), e.target.value);
  updateBoardMeta();
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') toggleBoard(false);
});

document.addEventListener('click', e => {
  const sessBtn = e.target.closest('[data-session-id]');
  if (sessBtn) {
    const id = sessBtn.dataset.sessionId;
    const found = getAllSessions().find(s => s.id === id);
    if (found) openSessionOnBoard(found, '', true);
    return;
  }

  const histBtn = e.target.closest('[data-history-idx]');
  if (histBtn) {
    const idx = Number(histBtn.dataset.historyIdx);
    const entry = loadSessionHistory()[idx];
    if (!entry) return;
    const target = entry.customSession || getAllSessions().find(s => s.id === entry.id);
    if (target) openSessionOnBoard(target, entry.originalQuery || '', true);
    return;
  }

  if (e.target.closest('#toggleHistoryBtn')) {
    boardShowHistory = !boardShowHistory;
    renderTeachingCanvas();
    return;
  }

  const actBtn = e.target.closest('[data-board-act]');
  if (actBtn && activeSession) {
    const act = actBtn.dataset.boardAct;
    const total = (activeSession.steps || []).length;
    if (act === 'prev') boardStepIndex = Math.max(0, boardStepIndex - 1);
    else if (act === 'next') boardStepIndex = Math.min(total - 1, boardStepIndex + 1);
    else if (act === 'all') boardStepIndex = Math.max(0, total - 1);
    else if (act === 'pause') boardPaused = !boardPaused;
    else if (act === 'simpler') boardShowSimpler = !boardShowSimpler;
    else if (act === 'hint') boardShowHint = !boardShowHint;
    else if (act === 'mistakes') boardShowMistakes = !boardShowMistakes;
    else if (act === 'final') boardShowFinal = !boardShowFinal;
    else if (act === 'followup') boardShowFollowup = !boardShowFollowup;
    else if (act === 'checkpoint') boardShowCheckpointAnswer = !boardShowCheckpointAnswer;
    renderTeachingCanvas();
  }
});

/* Dedicated Classroom & Chapter Notes listeners */
$('#navClassroomBtn')?.addEventListener('click', () => openClassroom());
$('#enterClassroomBtn')?.addEventListener('click', () => openClassroom(activeTopic));
$('#crBackBtn')?.addEventListener('click', () => {
  const shell = $('#classroomShell');
  if (shell?.classList.contains('is-fullscreen')) toggleClassroomFullscreen();
  showPage('tutor');
});
$('#crMyNotesBtn')?.addEventListener('click', () => toggleBoard());
$('#crFullscreenBtn')?.addEventListener('click', () => toggleClassroomFullscreen());
$('#crClearChat')?.addEventListener('click', () => {
  crConversationHistory = [];
  if ($('#crChatMessages')) $('#crChatMessages').innerHTML = '';
  addClassroomMessage('Chat cleared. Ask Vanguard for a fresh lesson anytime.', 'tutor');
});
$('#crChatForm')?.addEventListener('submit', e => {
  e.preventDefault();
  askClassroomTutor($('#crChatInput')?.value || '');
});
$('#crChapterFiles')?.addEventListener('change', e => {
  crAttachedFiles = Array.from(e.target.files || []);
  const box = $('#crUploadedFiles');
  if (box) {
    box.innerHTML = crAttachedFiles.map(f => `<span class="file-chip">${escapeHTML(f.name)}</span>`).join('');
  }
});

document.addEventListener('click', e => {
  if (e.target.closest('#notesEnterClassroomBtn')) {
    openClassroom(activeTopic);
    return;
  }
  const openCrSess = e.target.closest('[data-open-cr-session]');
  if (openCrSess) {
    const found = getAllSessions().find(s => s.id === openCrSess.dataset.openCrSession);
    if (found) {
      activeSession = validateClientSession(found);
      activeOriginalQuery = '';
      boardFallbackBanner = 'Opened prepared reference session. Ask Vanguard in chat for a fresh custom lesson.';
      resetBoardRevealState();
      openClassroom(found.chapter);
    }
    return;
  }
  const crPrompt = e.target.closest('[data-cr-prompt]');
  if (crPrompt) {
    askClassroomTutor(crPrompt.dataset.crPrompt);
    return;
  }
  const crSess = e.target.closest('[data-cr-session-id]');
  if (crSess) {
    const found = getAllSessions().find(s => s.id === crSess.dataset.crSessionId);
    if (found) {
      activeSession = validateClientSession(found);
      activeOriginalQuery = '';
      boardUnmatchedQuery = '';
      boardFallbackBanner = 'Viewing prepared fallback session. Ask Vanguard in chat for a fresh live lesson.';
      resetBoardRevealState();
      renderClassroomStage();
    }
    return;
  }
  if (e.target.closest('#crToggleHistoryBtn')) {
    boardShowHistory = !boardShowHistory;
    renderClassroomStage();
    return;
  }
  const crHist = e.target.closest('[data-cr-hist-idx]');
  if (crHist) {
    const entry = loadSessionHistory()[Number(crHist.dataset.crHistIdx)];
    if (!entry) return;
    const target = entry.customSession || getAllSessions().find(s => s.id === entry.id);
    if (target) {
      activeSession = validateClientSession(target);
      activeOriginalQuery = entry.originalQuery || '';
      boardUnmatchedQuery = '';
      boardFallbackBanner = entry.isCustomAI ? '' : 'Viewing prepared fallback session from history.';
      resetBoardRevealState();
      renderClassroomStage();
    }
    return;
  }
  const crAct = e.target.closest('[data-cr-act]');
  if (crAct) {
    const act = crAct.dataset.crAct;
    const total = (activeSession && activeSession.steps ? activeSession.steps.length : 1);
    if (act === 'prev') boardStepIndex = Math.max(0, boardStepIndex - 1);
    else if (act === 'next') boardStepIndex = Math.min(total - 1, boardStepIndex + 1);
    else if (act === 'hint') boardShowHint = !boardShowHint;
    else if (act === 'pause') boardPaused = !boardPaused;
    else if (act === 'final') boardShowFinal = !boardShowFinal;
    else if (act === 'mistakes') boardShowMistakes = !boardShowMistakes;
    else if (act === 'checkpoint') boardShowCheckpoint = !boardShowCheckpoint;
    else if (act === 'checkpoint-ans') boardShowCheckpointAnswer = !boardShowCheckpointAnswer;
    else if (act === 'notes') { toggleBoard(); return; }
    else if (act === 'fullscreen') { toggleClassroomFullscreen(); return; }
    renderClassroomStage();
  }
});

document.addEventListener('fullscreenchange', () => {
  const shell = $('#classroomShell');
  if (!document.fullscreenElement && shell?.classList.contains('is-fullscreen')) {
    shell.classList.remove('is-fullscreen');
    const topBtn = $('#crFullscreenBtn');
    if (topBtn) topBtn.textContent = 'Fullscreen';
    renderClassroomStage();
  }
});
