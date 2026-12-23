/* ==========================================================================
   LEARNMATE BACKEND SELF-TEST
   Tests server startup, static security, /api/health, /api/tutor validation,
   PYQ grounding loader, JSON parser, and structured lesson validator
   WITHOUT calling external APIs or exposing any API key.
   Run with: npm run test:backend
   ========================================================================== */

'use strict';

const assert = require('assert');
const { server, buildPYQReference, extractJSON, validateAndNormalizeSession, buildSystemInstruction } = require('./server.js');

async function runTests() {
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  const { port } = server.address();
  const base = `http://127.0.0.1:${port}`;
  let passed = 0;

  async function check(name, fn) {
    await fn();
    passed += 1;
    console.log(`  PASS: ${name}`);
  }

  try {
    await check('GET /api/health returns valid status JSON', async () => {
      const res = await fetch(`${base}/api/health`);
      assert.strictEqual(res.status, 200);
      const data = await res.json();
      assert.strictEqual(data.ok, true);
      assert.strictEqual(data.backend, 'learnmate-gemini-proxy');
      assert.ok(data.sessionsLoaded >= 20, `Expected >=20 sessions, got ${data.sessionsLoaded}`);
      assert.ok(data.pyqSubjectsIndexed.includes('maths'));
      assert.ok(data.pyqSubjectsIndexed.includes('science'));
      assert.ok(data.pyqSubjectsIndexed.includes('sst'));
    });

    await check('GET / serves index.html with Chapter Notes and dedicated Classroom page', async () => {
      const res = await fetch(`${base}/`);
      assert.strictEqual(res.status, 200);
      const html = await res.text();
      assert.ok(html.includes('data-stage="notes"'));
      assert.ok(html.includes('Chapter Notes'));
      assert.ok(html.includes('id="page-classroom"'));
      assert.ok(html.includes('id="crFullscreenBtn"'));
      assert.ok(html.includes('id="openBoardBtn"'));
      assert.ok(html.includes('data/sessions-library.js'));
    });

    await check('Security: GET /.env, /server.js, /package.json return 403 Forbidden', async () => {
      const r1 = await fetch(`${base}/.env`);
      const r2 = await fetch(`${base}/server.js`);
      const r3 = await fetch(`${base}/package.json`);
      const r4 = await fetch(`${base}/package-lock.json`);
      assert.strictEqual(r1.status, 403);
      assert.strictEqual(r2.status, 403);
      assert.strictEqual(r3.status, 403);
      assert.strictEqual(r4.status, 403);
    });

    await check('POST /api/tutor rejects empty message with 400', async () => {
      const res = await fetch(`${base}/api/tutor`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: '   ' })
      });
      assert.strictEqual(res.status, 400);
      const data = await res.json();
      assert.strictEqual(data.code, 'EMPTY_MESSAGE');
    });

    await check('POST /api/tutor without GEMINI_API_KEY returns honest 503', async () => {
      if ((process.env.GEMINI_API_KEY || '').trim()) {
        console.log('    (Skipped 503 check because GEMINI_API_KEY is set in environment)');
        return;
      }
      const res = await fetch(`${base}/api/tutor`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: 'Teach me the Fundamental Theorem of Arithmetic', subjectId: 'maths', chapter: 'Real Numbers' })
      });
      assert.strictEqual(res.status, 503);
      const data = await res.json();
      assert.strictEqual(data.code, 'KEY_MISSING');
    });

    await check('validateAndNormalizeSession accepts rich Gemini lesson & rejects invalid schema', async () => {
      assert.strictEqual(validateAndNormalizeSession(null), null);
      assert.strictEqual(validateAndNormalizeSession({ concept: 'Missing steps' }), null);
      const ok = validateAndNormalizeSession({
        concept: 'Fundamental Theorem of Arithmetic',
        prerequisites: ['Prime numbers'],
        definitions: [{ term: 'Prime Number', meaning: 'Only two factors: 1 and itself' }],
        explanation: 'Shows every composite number has a unique prime fingerprint.',
        examples: [{ title: 'NCERT Example', problem: 'Factorise 140', solution: '2^2 × 5 × 7' }],
        steps: [{ title: 'Factorise', body: '140 = 2 × 70 = 2^2 × 5 × 7', why: 'Break into primes step by step' }],
        commonMistakes: ['Treating 1 as prime'],
        checkpoint: { prompt: 'Is 1 prime?', answer: 'No' },
        finalAnswer: '2^2 × 5 × 7',
        followup: 'Find HCF(12, 18) using prime factorisation.'
      }, { subjectId: 'maths', chapter: 'Real Numbers' });
      assert.ok(ok);
      assert.strictEqual(ok.isCustomAI, true);
      assert.strictEqual(ok.prerequisites.length, 1);
      assert.strictEqual(ok.examples.length, 1);
      assert.strictEqual(ok.commonMistakes[0], 'Treating 1 as prime');
      assert.strictEqual(ok.mistakes[0], 'Treating 1 as prime');
    });

    await check('buildSystemInstruction enforces Hinglish, WHY before HOW, and Fundamental Theorem schema', async () => {
      const prompt = buildSystemInstruction('hinglish', 'Mathematics', 'Real Numbers');
      assert.ok(prompt.includes('WHY'));
      assert.ok(prompt.includes('Hinglish'));
      assert.ok(prompt.includes('Fundamental Theorem of Arithmetic'));
      assert.ok(prompt.includes('"prerequisites"'));
      assert.ok(prompt.includes('"examples"'));
      assert.ok(prompt.includes('"checkpoint"'));
    });

    await check('PYQ grounding helper separates bundled vs missing PDFs honestly', async () => {
      const sstRef = buildPYQReference('sst', 'The Rise of Nationalism in Europe');
      assert.ok(sstRef.includes('social-science-pyq-2022-2026.pdf'));
      const engRef = buildPYQReference('english', 'Grammar');
      assert.ok(engRef.includes('No bundled PYQ PDF'));
    });

    await check('extractJSON handles markdown-fenced Gemini responses', async () => {
      const parsed = extractJSON('```json\n{"reply":"Hello","session":{"id":"test"}}\n```');
      assert.strictEqual(parsed.reply, 'Hello');
      assert.strictEqual(parsed.session.id, 'test');
    });

    console.log(`\nALL ${passed} LOCAL BACKEND TESTS PASSED.`);
    console.log('NOTE: Live calls to Google Gemini API were NOT tested in this sandbox because no outbound internet / GEMINI_API_KEY is available here.\n');
  } finally {
    server.close();
  }
}

runTests().catch(err => {
  console.error('TEST FAILED:', err);
  process.exit(1);
});
