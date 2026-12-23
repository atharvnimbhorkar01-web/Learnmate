/* ==========================================================================
   LEARNMATE — SECURE GEMINI API BACKEND & STATIC SERVER
   Zero external npm dependencies (uses Node.js 18+ built-in http & fetch).

   SECURITY:
     - API key is read ONLY on the server from process.env.GEMINI_API_KEY.
     - Key is sent in the x-goog-api-key header (never in URLs or logs).
     - Direct HTTP requests to .env, server.js, package.json, test-backend.js are blocked.
   ========================================================================== */

'use strict';

const http = require('http');
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = __dirname;

/* ---------- Load .env without external dependencies ---------- */
function loadDotEnv() {
  const envPath = path.join(ROOT, '.env');
  if (!fs.existsSync(envPath)) return;
  const content = fs.readFileSync(envPath, 'utf8');
  content.split(/\r?\n/).forEach(line => {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) return;
    const eq = trimmed.indexOf('=');
    if (eq === -1) return;
    const key = trimmed.slice(0, eq).trim();
    let val = trimmed.slice(eq + 1).trim();
    if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
      val = val.slice(1, -1);
    }
    if (!Object.prototype.hasOwnProperty.call(process.env, key)) {
      process.env[key] = val;
    }
  });
}
loadDotEnv();

const PORT = Number(process.env.PORT || 3000);
const GEMINI_MODEL = (process.env.GEMINI_MODEL || 'gemini-3.8-flash').trim();
const MAX_BODY_BYTES = 12 * 1024 * 1024; // 12 MB cap for optional images/PDFs

/* ---------- Load PYQ Index & Session Library for server-side grounding ---------- */
function loadBrowserGlobal(relPath, globalName) {
  try {
    const full = path.join(ROOT, relPath);
    if (!fs.existsSync(full)) return null;
    const code = fs.readFileSync(full, 'utf8');
    const sandbox = { window: {} };
    vm.runInNewContext(code, sandbox, { timeout: 1000 });
    return sandbox.window[globalName] || null;
  } catch (err) {
    console.warn(`[LearnMate] Could not load ${relPath}:`, err.message);
    return null;
  }
}

const PYQ_INDEX = loadBrowserGlobal('data/pyq-index.js', 'LEARNMATE_PYQ_INDEX') || {};
const SESSIONS_LIBRARY = loadBrowserGlobal('data/sessions-library.js', 'LEARNMATE_SESSIONS') || [];

/* ---------- Helpers ---------- */
const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.pdf': 'application/pdf',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2'
};

const BLOCKED_FILES = new Set(['.env', '.env.example', '.gitignore', 'server.js', 'package.json', 'package-lock.json', 'test-backend.js']);

function sendJSON(res, status, obj) {
  const body = JSON.stringify(obj);
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type'
  });
  res.end(body);
}

function readJSONBody(req) {
  return new Promise((resolve, reject) => {
    let total = 0;
    const chunks = [];
    req.on('data', chunk => {
      total += chunk.length;
      if (total > MAX_BODY_BYTES) {
        const err = new Error('Request payload exceeds 12 MB limit. Use a smaller image or PDF.');
        err.statusCode = 413;
        reject(err);
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => {
      try {
        const raw = Buffer.concat(chunks).toString('utf8');
        resolve(raw ? JSON.parse(raw) : {});
      } catch {
        const err = new Error('Invalid JSON request body.');
        err.statusCode = 400;
        reject(err);
      }
    });
    req.on('error', reject);
  });
}

function extractJSON(text) {
  if (!text) return null;
  let cleaned = String(text).trim();
  const fenceMatch = cleaned.match(/^```(?:json)?\s*([\s\S]*?)\s*```$/i);
  if (fenceMatch) cleaned = fenceMatch[1].trim();
  try {
    return JSON.parse(cleaned);
  } catch {
    const first = cleaned.indexOf('{');
    const last = cleaned.lastIndexOf('}');
    if (first !== -1 && last > first) {
      try {
        return JSON.parse(cleaned.slice(first, last + 1));
      } catch {
        return null;
      }
    }
    return null;
  }
}

function asStringArray(val) {
  if (Array.isArray(val)) return val.map(x => String(x || '').trim()).filter(Boolean);
  if (typeof val === 'string' && val.trim()) return [val.trim()];
  return [];
}

/**
 * Validates and normalizes Gemini session JSON so the frontend always receives
 * a predictable, safe contract matching the Classroom renderer.
 */
function validateAndNormalizeSession(raw, ctx = {}) {
  if (!raw || typeof raw !== 'object') return null;
  const concept = String(raw.concept || raw.title || '').trim();
  const rawSteps = Array.isArray(raw.steps) ? raw.steps : [];
  const steps = rawSteps
    .map((st, idx) => {
      if (!st || typeof st !== 'object') return null;
      const body = String(st.body || st.content || st.explanation || '').trim();
      const title = String(st.title || `Step ${idx + 1}`).trim();
      const why = String(st.why || st.reason || '').trim();
      if (!body && !title) return null;
      return { title, body, why };
    })
    .filter(Boolean);

  if (!concept || steps.length === 0) return null;

  const definitions = Array.isArray(raw.definitions)
    ? raw.definitions
        .map(d => {
          if (typeof d === 'string' && d.trim()) return { term: 'Definition', meaning: d.trim() };
          if (d && typeof d === 'object' && (d.term || d.meaning)) {
            return { term: String(d.term || 'Term').trim(), meaning: String(d.meaning || d.definition || '').trim() };
          }
          return null;
        })
        .filter(d => d && d.meaning)
    : [];

  const examples = Array.isArray(raw.examples)
    ? raw.examples
        .map(ex => {
          if (!ex || typeof ex !== 'object') return null;
          const problem = String(ex.problem || ex.question || '').trim();
          const solution = String(ex.solution || ex.answer || '').trim();
          if (!problem && !solution) return null;
          return {
            title: String(ex.title || 'Example').trim(),
            problem,
            solution
          };
        })
        .filter(Boolean)
    : [];

  let table = null;
  if (raw.table && Array.isArray(raw.table.headers) && Array.isArray(raw.table.rows) && raw.table.rows.length) {
    table = {
      headers: raw.table.headers.map(h => String(h || '')),
      rows: raw.table.rows.map(r => (Array.isArray(r) ? r.map(c => String(c ?? '')) : [String(r ?? '')]))
    };
  }

  let checkpoint = null;
  if (raw.checkpoint && typeof raw.checkpoint === 'object' && raw.checkpoint.prompt) {
    checkpoint = {
      prompt: String(raw.checkpoint.prompt).trim(),
      answer: String(raw.checkpoint.answer || '').trim()
    };
  }

  const mistakes = asStringArray(raw.commonMistakes || raw.mistakes);

  return {
    id: String(raw.id || `ai-${Date.now()}`).trim(),
    subjectId: String(raw.subjectId || ctx.subjectId || 'maths').trim(),
    chapter: String(raw.chapter || ctx.chapter || 'General').trim(),
    concept,
    type: String(raw.type || ctx.detectedType || 'AI-Generated Lesson').trim(),
    source: String(raw.source || `Gemini AI Lesson (${GEMINI_MODEL})`).trim(),
    prerequisites: asStringArray(raw.prerequisites),
    definitions,
    explanation: String(raw.explanation || '').trim(),
    question: String(raw.question || ctx.message || '').trim(),
    given: asStringArray(raw.given),
    asked: String(raw.asked || '').trim(),
    concepts: asStringArray(raw.concepts),
    examples,
    diagram: String(raw.diagram || '').trim(),
    table,
    steps,
    hint: String(raw.hint || '').trim(),
    commonMistakes: mistakes,
    mistakes, // backward compatibility with Chapter Notes & older readers
    checkpoint,
    finalAnswer: String(raw.finalAnswer || '').trim(),
    followup: String(raw.followup || '').trim(),
    isCustomAI: true
  };
}

function buildPYQReference(subjectId, chapter) {
  const sub = PYQ_INDEX[subjectId];
  if (!sub || !sub.available) {
    return `No bundled PYQ PDF exists for subjectId="${subjectId || 'unknown'}". Never claim an AI-generated question is an actual PYQ.`;
  }
  const chapters = sub.chapters || {};
  const chLower = (chapter || '').toLowerCase();
  const matchKey = Object.keys(chapters).find(k =>
    k.toLowerCase() === chLower ||
    chLower.includes(k.toLowerCase()) ||
    k.toLowerCase().includes(chLower)
  );
  const info = matchKey ? chapters[matchKey] : null;
  const parts = [
    `Bundled PYQ PDF: ${sub.title} (${sub.sets} sets, ${sub.totalQuestions} total questions, file: ${sub.pdf}).`
  ];
  if (info) {
    parts.push(`Matched chapter "${matchKey}": ${info.questions} questions starting at PDF page ${info.page}.`);
    if (info.types) {
      parts.push(`Question-type page jumps: ${JSON.stringify(info.types)}`);
    }
    if (Array.isArray(info.samples) && info.samples.length) {
      parts.push('Verified extracted sample PYQs:\n' + info.samples.slice(0, 2).map(s => `- [${s.ref}] ${s.text.slice(0, 350)}`).join('\n'));
    } else {
      parts.push('Note: Question bodies in this Maths/Science PDF are embedded images, so do not claim verbatim PDF text unless provided by the student.');
    }
  }
  return parts.join('\n');
}

function buildSystemInstruction(language, subject, chapter) {
  const langRule = language === 'hindi'
    ? 'Respond in clear Hindi (Devanagari script) keeping standard CBSE English technical terms in brackets.'
    : language === 'english'
      ? 'Respond in crisp, encouraging English suitable for a CBSE Class 10 student.'
      : 'Respond in natural, understandable Hinglish (Hindi in Roman script mixed cleanly with accurate English CBSE technical terminology). For Hindi Course B, use Devanagari script where appropriate.';

  return [
    'You are LearnMate, an expert Class 10 CBSE AI classroom teacher covering all six subjects:',
    '1. Mathematics (Standard/Basic)  2. Science  3. Social Science  4. English Communicative (101)  5. Hindi Course B (085)  6. Artificial Intelligence (417).',
    `Current focus — Subject: ${subject || 'General'} | Chapter: ${chapter || 'General'}.`,
    `Language style: ${langRule}`,
    '',
    'CORE TEACHING RULES:',
    '- Generate a FRESH, dynamic classroom lesson tailored to the student request—never dump robotic pre-written notes.',
    '- ALWAYS explain WHY the concept matters BEFORE teaching HOW to solve/apply it.',
    '- Start from prerequisites (e.g., if teaching Fundamental Theorem of Arithmetic, begin with prime numbers & composite numbers, then prime factorisation, exact theorem statement, WHY uniqueness matters, NCERT example, Board-level problem, Competency-based application, and checkpoint!).',
    '- Every step MUST contain both working/reasoning ("body") AND clear justification ("why").',
    '- Include NCERT-style, Board-level, and Competency-based examples whenever teaching a concept.',
    '- Clearly distinguish sources: ONLY use type="Actual PYQ" when citing a verified PYQ extract provided in context or uploaded by the student. Otherwise use "AI-Generated Lesson" / "AI-Generated Practice" and source="Gemini AI Lesson".',
    '- Evaluate student attempts honestly when they share notes, rough calculations, or checkpoint answers.',
    '',
    'REQUIRED JSON OUTPUT FORMAT (return ONLY valid JSON, no markdown code fences):',
    '{',
    '  "reply": "Warm, brief chat message (2-4 sentences) confirming what you just put on the Classroom Teaching Board and guiding the student to Step 1.",',
    '  "session": {',
    '    "id": "ai-unique-slug",',
    '    "subjectId": "maths|science|sst|english|hindi|ai",',
    '    "chapter": "Chapter name",',
    '    "concept": "Lesson / concept title",',
    '    "type": "AI-Generated Lesson | Board Standard | Competency-Based | Case-Based | Assertion–Reason | Actual PYQ",',
    '    "source": "Gemini AI Lesson (freshly generated)",',
    '    "prerequisites": ["Prerequisite 1", "Prerequisite 2"],',
    '    "definitions": [{ "term": "Key Term", "meaning": "Clear definition in Hinglish + English term" }],',
    '    "explanation": "Big-picture intuition: WHY this concept exists and how it connects to real exams",',
    '    "question": "Core focus question or problem statement",',
    '    "given": ["Given item 1"],',
    '    "asked": "Exact thing to prove / find / explain",',
    '    "concepts": ["Formula or rule 1", "Formula or rule 2"],',
    '    "examples": [',
    '      { "title": "NCERT Example", "problem": "...", "solution": "..." },',
    '      { "title": "Board-Level Question", "problem": "...", "solution": "..." },',
    '      { "title": "Competency-Based Question", "problem": "...", "solution": "..." }',
    '    ],',
    '    "diagram": "Optional clean ASCII diagram / factor tree / flow (empty string if unnecessary)",',
    '    "table": { "headers": ["Col 1", "Col 2"], "rows": [["val", "val"]] },',
    '    "steps": [',
    '      { "title": "Clear step heading", "body": "Working, equations, or detailed explanation", "why": "WHY we do this step (Hinglish)" }',
    '    ],',
    '    "hint": "Actionable hint without spoiling the full solution",',
    '    "commonMistakes": ["Trap 1", "Trap 2"],',
    '    "checkpoint": { "prompt": "Quick interactive question to test understanding", "answer": "Expected reasoning & answer" },',
    '    "finalAnswer": "Concise final conclusion / answer with units",',
    '    "followup": "One unfamiliar competency-based practice question"',
    '  }',
    '}',
    'Set "table": null when a table is not helpful. Include at least 3 well-structured steps for full lessons.'
  ].join('\n');
}

function buildGeminiContents(payload) {
  const contents = [];

  if (Array.isArray(payload.history)) {
    payload.history.slice(-8).forEach(msg => {
      if (!msg || !msg.text) return;
      contents.push({
        role: msg.role === 'user' ? 'user' : 'model',
        parts: [{ text: String(msg.text).slice(0, 2000) }]
      });
    });
  }

  const pyqRef = buildPYQReference(payload.subjectId, payload.chapter);
  const contextLines = [
    `Student message: ${String(payload.message || '').trim()}`,
    payload.subject ? `Subject: ${payload.subject} (${payload.subjectId || ''})` : '',
    payload.chapter ? `Chapter: ${payload.chapter}` : '',
    payload.detectedType ? `Detected question type hint: ${payload.detectedType}` : '',
    payload.boardNotes ? `Student's My Notes scratchpad:\n${String(payload.boardNotes).slice(0, 2500)}` : '',
    payload.activeSession && payload.activeSession.concept
      ? `Currently open Classroom lesson: ${payload.activeSession.concept} (${payload.activeSession.chapter}) — Question: ${String(payload.activeSession.question || '').slice(0, 500)}`
      : '',
    `PYQ Reference Context:\n${pyqRef}`
  ].filter(Boolean);

  const parts = [{ text: contextLines.join('\n\n') }];

  if (Array.isArray(payload.attachments)) {
    const allowedMimePrefixes = ['image/', 'application/pdf'];
    payload.attachments.slice(0, 4).forEach(att => {
      if (!att) return;
      if (att.textContent) {
        parts.push({
          text: `Attached note/file (${String(att.name || 'attachment').slice(0, 80)}):\n${String(att.textContent).slice(0, 8000)}`
        });
      } else if (att.base64 && att.mimeType && allowedMimePrefixes.some(p => String(att.mimeType).startsWith(p))) {
        parts.push({
          inlineData: {
            mimeType: String(att.mimeType),
            data: String(att.base64)
          }
        });
      }
    });
  }

  contents.push({ role: 'user', parts });
  return contents;
}

async function handleTutorRequest(req, res) {
  let payload;
  try {
    payload = await readJSONBody(req);
  } catch (err) {
    return sendJSON(res, err.statusCode || 400, { error: err.message, code: 'BAD_REQUEST' });
  }

  const message = String(payload.message || '').trim();
  if (!message) {
    return sendJSON(res, 400, { error: 'Message cannot be empty.', code: 'EMPTY_MESSAGE' });
  }

  const apiKey = (process.env.GEMINI_API_KEY || '').trim();
  if (!apiKey) {
    return sendJSON(res, 503, {
      error: 'GEMINI_API_KEY is not configured on the backend server. Add your free Google AI Studio key in .env and restart node server.js.',
      code: 'KEY_MISSING'
    });
  }

  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(GEMINI_MODEL)}:generateContent`;
  const requestBody = {
    system_instruction: {
      parts: [{ text: buildSystemInstruction(payload.language, payload.subject, payload.chapter) }]
    },
    contents: buildGeminiContents(payload),
    generationConfig: {
      temperature: 0.45,
      responseMimeType: 'application/json'
    }
  };

  try {
    const apiRes = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-goog-api-key': apiKey
      },
      body: JSON.stringify(requestBody)
    });

    const data = await apiRes.json().catch(() => ({}));
    if (!apiRes.ok) {
      const apiMsg = data && data.error && data.error.message ? data.error.message : `Gemini API error (${apiRes.status})`;
      const statusOut = apiRes.status === 429 ? 429 : apiRes.status >= 400 && apiRes.status < 500 ? apiRes.status : 502;
      return sendJSON(res, statusOut, {
        error: apiRes.status === 429
          ? 'Gemini free-tier rate limit reached (HTTP 429). Wait a minute or switch GEMINI_MODEL=gemini-3.5-flash-lite in .env.'
          : apiMsg,
        code: `GEMINI_HTTP_${apiRes.status}`
      });
    }

    const rawText =
      data &&
      data.candidates &&
      data.candidates[0] &&
      data.candidates[0].content &&
      Array.isArray(data.candidates[0].content.parts)
        ? data.candidates[0].content.parts.map(p => p.text || '').join('')
        : '';

    const parsed = extractJSON(rawText);
    if (!parsed || typeof parsed !== 'object') {
      return sendJSON(res, 502, {
        error: 'Gemini returned a malformed (non-JSON) response. Please retry your question.',
        code: 'MALFORMED_RESPONSE'
      });
    }

    const normalizedSession = validateAndNormalizeSession(parsed.session, {
      subjectId: payload.subjectId,
      chapter: payload.chapter,
      message,
      detectedType: payload.detectedType
    });

    if (!normalizedSession && !parsed.reply) {
      return sendJSON(res, 502, {
        error: 'Gemini response did not include a valid lesson or reply. Please retry.',
        code: 'INVALID_SCHEMA'
      });
    }

    return sendJSON(res, 200, {
      reply: String(parsed.reply || 'I have created a fresh step-by-step lesson on the Classroom board.').trim(),
      session: normalizedSession,
      model: GEMINI_MODEL
    });
  } catch (err) {
    return sendJSON(res, 502, {
      error: `Could not reach Gemini API: ${err.message}`,
      code: 'NETWORK_ERROR'
    });
  }
}

/* ---------- Static File Server ---------- */
function serveStatic(req, res, pathname) {
  let reqPath = pathname === '/' ? '/index.html' : decodeURIComponent(pathname);
  const safePath = path.normalize(reqPath).replace(/^(\.\.[/\\])+/, '');
  const baseName = path.basename(safePath);

  if (BLOCKED_FILES.has(baseName) || baseName.startsWith('.env')) {
    res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Forbidden');
    return;
  }

  const fullPath = path.join(ROOT, safePath);
  if (!fullPath.startsWith(ROOT)) {
    res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Forbidden');
    return;
  }

  fs.stat(fullPath, (err, stat) => {
    if (err || !stat.isFile()) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Not found');
      return;
    }
    const ext = path.extname(fullPath).toLowerCase();
    res.writeHead(200, { 'Content-Type': MIME_TYPES[ext] || 'application/octet-stream' });
    fs.createReadStream(fullPath).pipe(res);
  });
}

/* ---------- HTTP Server ---------- */
const server = http.createServer((req, res) => {
  const parsedUrl = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
  const pathname = parsedUrl.pathname;

  if (req.method === 'OPTIONS') {
    res.writeHead(204, {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type'
    });
    res.end();
    return;
  }

  if (pathname === '/api/health' && req.method === 'GET') {
    return sendJSON(res, 200, {
      ok: true,
      backend: 'learnmate-gemini-proxy',
      geminiConfigured: Boolean((process.env.GEMINI_API_KEY || '').trim()),
      model: GEMINI_MODEL,
      sessionsLoaded: SESSIONS_LIBRARY.length,
      pyqSubjectsIndexed: Object.keys(PYQ_INDEX).filter(k => PYQ_INDEX[k] && PYQ_INDEX[k].available)
    });
  }

  if (pathname === '/api/tutor' && req.method === 'POST') {
    return handleTutorRequest(req, res);
  }

  if (req.method === 'GET' || req.method === 'HEAD') {
    return serveStatic(req, res, pathname);
  }

  sendJSON(res, 405, { error: 'Method not allowed' });
});

if (require.main === module) {
  server.listen(PORT, () => {
    const keyReady = Boolean((process.env.GEMINI_API_KEY || '').trim());
    console.log(`\n  LEARNMATE server running at http://localhost:${PORT}`);
    console.log(`  Gemini model: ${GEMINI_MODEL}`);
    console.log(`  GEMINI_API_KEY configured: ${keyReady ? 'YES' : 'NO (add your key to .env)'}\n`);
  });
}

module.exports = { server, buildSystemInstruction, buildPYQReference, extractJSON, validateAndNormalizeSession };
