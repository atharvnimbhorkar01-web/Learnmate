# LearnMate — Class 10 CBSE Classroom Edition

An editorial Class 10 CBSE learning platform combining a dark/light magazine-style homepage (two distinct themes and portraits, Newsreader editorial typography, and smooth damped scroll motion) with a full **Classroom Workspace**, slide-out **Classroom Board**, built-in subject knowledge for all six subjects, indexed local **PYQ PDF references (2022–2026)**, and a clean **AI backend integration adapter**.

## Quick Start (VS Code)

1. Extract `learnmate-classroom-final.zip`.
2. Open the `learnmate/` folder in **VS Code**.
3. Start **Live Server** (recommended so PDF page jumps `#page=N` work reliably across browsers) and open `index.html`.
4. No build step, bundler, or `npm install` is required.

## Consistent Learning Flow

- **Homepage `Start Learning`** → **Subject Selection** (`#page-learning`)
- **Clicking any of the 6 subjects on the homepage** → same **Subject Selection** page (highlights the selected subject)
- **Subject Selection** → **Chapter Selection** (`#page-chapters`)
- **Chapter Selection / Custom Topic** → **Classroom Workspace** (`#page-tutor`)

## Classroom Workspace & Features

- **Large Central Teaching Canvas** with four structured tabs:
  1. **Before You Begin:** Common mistakes first, prerequisites, and concept purpose.
  2. **Concept & Method:** Natural Hinglish intuition, structured working/equation space, and independent-attempt prompts.
  3. **PYQ Archive:** Chapter-wise links directly into the bundled PDFs (`#page=N`) with verified counts and question-type breakdowns.
  4. **Practice & Mastery:** Six-stage ladder from NCERT mastery to competency-based, case-based, mixed practice, and weak-area revision.
- **CLASSROOM BOARD:** Click the **`CLASSROOM BOARD`** button in the Classroom header to slide open an editable multiline scratchpad for rough steps, notes, and calculations. Supports **Clear**, **Close**, **Reopen**, character count, and per-chapter `localStorage` persistence. Matches Dark Mode (charcoal board, light text, crimson accent) and Light Mode (warm ivory board, dark text, Oxford forest-green accent).
- **Optional Composer Attachments:** No PDF upload is required to start any lesson. Use the paperclip icon inside the tutor composer to optionally attach PDFs, PPT/PPTX slides, images, or notes for the current session.

## Bundled PYQ PDFs — Indexing Status

| Subject | File | Indexed Contents | Text Extraction Status |
| :--- | :--- | :--- | :--- |
| Mathematics (041) | `assets/materials/maths-standard-pyq-2022-2026.pdf` | 1,503 Qs · 80 sets · Exact chapter & question-type pages | **Index only** — question bodies are embedded images (direct PDF page links provided; OCR needed for automated text search) |
| Science (086) | `assets/materials/science-pyq-2022-2026.pdf` | 1,565 Qs · 80 sets · Exact chapter & question-type pages | **Index only** — question bodies are embedded images (direct PDF page links provided; OCR needed for automated text search) |
| Social Science (087) | `assets/materials/social-science-pyq-2022-2026.pdf` | 1,349 Qs + 25 maps · 75 sets · Exact chapter pages | **Full text** — verbatim sample Q&As + marking-scheme answers extracted into `data/pyq-index.js` |
| English Communicative (101) | *None bundled* | Official CBSE 2026–27 link & roadmap | Honest notice shown in Classroom |
| Hindi Course B (085) | *None bundled* | Official CBSE 2026–27 link & roadmap | Honest notice shown in Classroom |
| Artificial Intelligence (417) | *None bundled* | Official CBSE 2026–27 link & roadmap | Honest notice shown in Classroom |

## Connecting a Real AI Backend (No Frontend API Keys)

This project never ships API keys in frontend JavaScript and does **not** fabricate fake AI responses.

To connect a secure backend endpoint (e.g., Node/Express, Python/FastAPI, or Cloudflare Worker calling your model provider server-side), define:

```html
<script>
  window.LEARNMATE_API_ENDPOINT = "https://your-server.example/api/tutor";
</script>
```

before loading `script.js`. When set, `window.LearnMateBackend.send(payload)` sends a `POST` request with:

```json
{
  "subject": "Mathematics",
  "subjectId": "maths",
  "chapter": "Arithmetic Progressions",
  "stage": "prepare",
  "language": "hinglish",
  "message": "...",
  "attachments": [{ "name": "notes.pdf", "size": 12345, "type": "application/pdf" }],
  "boardNotes": "...",
  "pyqContext": { "...": "indexed metadata & sample Q&As" }
}
```

and expects `{ "reply": "..." }` in response.

## Project Structure

```text
learnmate/
  index.html
  style.css
  script.js
  README.md
  data/
    pyq-index.js
  assets/
    images/
      goggins-ultramarathon.jpg
      goggins-light.jpg
    materials/
      maths-standard-pyq-2022-2026.pdf
      science-pyq-2022-2026.pdf
      social-science-pyq-2022-2026.pdf
```

## Pre-Made Teaching Session System (`data/sessions-library.js`)

The classroom now separates three distinct roles:
- **Classroom Board (central workspace):** The primary step-by-step teaching space loaded with pre-made sessions from `window.LEARNMATE_SESSIONS`. Shows the question, preserved original student question, given data, what is being asked, concepts/formulas, diagram/visual layout, progressive working steps with Hinglish **WHY** explanations, **Hint**, **Simpler**, **Common Mistakes**, **Final Answer**, **Follow-Up Competency Question**, and **History** (`localStorage` key `lm-session-history`).
- **LearnMate Tutor (right chat rail):** Used for communication, typing doubts/questions (which match and open the closest prepared session directly on the Classroom Board), and lesson commands (`next step`, `prev`, `pause`, `resume`, `hint`, `simpler`, `common mistakes`, `final answer`, `follow up`).
- **My Notes (slide-out drawer):** Personal multiline scratchpad saved per chapter in `localStorage` (`lm-board-<subject>-<chapter>`).

### Current Pre-Made Session Library Scope (23 Sessions)
- **Mathematics (10):** Real Numbers, Polynomials, Linear Equations, Quadratic Equations, Arithmetic Progressions, Triangles (BPT), Coordinate Geometry, Trigonometry Heights, Circles, Statistics/Probability (Assertion–Reason).
- **Science (5):** Chemical Reactions, Acids/Bases/Salts, Life Processes, Light (Reflection/Refraction), Electricity.
- **Social Science (3):** Rise of Nationalism in Europe (**Actual PYQ** from `social-science-pyq-2022-2026.pdf` p.5), Political Parties, Money & Credit (Case-Based).
- **English Communicative (2):** Reading Comprehension Inference, Reported Speech.
- **Hindi Course B (1):** Samas Vigrah.
- **Artificial Intelligence (2):** Confusion Matrix & Evaluation, AI Project Cycle (4Ws).

> **Honesty & Coverage Note:** These 23 sessions cover key question patterns across all 6 subjects—they do **not** claim to individually pre-write every conceivable exam question. Actual PYQs are explicitly tagged **`Actual PYQ`**, while original template patterns are tagged **`Prepared Practice Pattern`**. When a student asks a question with no matching pre-made session:
> - **Backend offline:** The board displays the student's question honestly with no fabricated AI solution, plus one-click links to the closest prepared sessions or PYQ PDF.
> - **Backend connected (`window.LEARNMATE_API_ENDPOINT`):** LearnMate POSTs `{ mode: "generate_session", ... }` requesting the same Classroom Board JSON schema, renders the returned session step by step on the board, and persists it in browser **History**.

## Live Gemini AI Backend Setup (`server.js`)

Zero external npm packages required — uses Node.js 18+ built-in `http` and `fetch`.

1. Get a **free-tier** API key from Google AI Studio: https://aistudio.google.com/apikey  
   *(No paid billing is required for free-tier models such as `gemini-3.8-flash` or `gemini-3.5-flash-lite`.)*
2. Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```
3. Paste your key inside `.env`:
   ```env
   GEMINI_API_KEY=your_key_here
   GEMINI_MODEL=gemini-3.8-flash
   PORT=3000
   ```
   *(If you hit free-tier HTTP 429 rate limits, switch to `GEMINI_MODEL=gemini-3.5-flash-lite`.)*
4. Start the server:
   ```bash
   node server.js
   ```
5. Open **http://localhost:3000** in your browser.
   - Status badge in the classroom turns **`Gemini Ready · gemini-3.8-flash`**.
   - **CLASSROOM BOARD** button opens the sliding side panel for your notes, calculations, and rough working (auto-saved per chapter, Dark/Light mode supported).
   - **Teaching Board** tab displays structured step-by-step lessons (equations, tables, diagrams, hinglish **WHY** notes, interactive checkpoints, hints, common mistakes, final answer, follow-up practice).
   - Optional images, PDFs, and `.txt`/`.md` notes attached in the chat composer are sent directly to Gemini on the backend.
   - Run `npm run test:backend` anytime to verify local server health, security blocking of `.env`/`server.js`, and validation logic.

> **Security:** Your `GEMINI_API_KEY` stays strictly on the server in `.env`, is sent via the `x-goog-api-key` header, and is never exposed to frontend JavaScript. `.env` is excluded via `.gitignore` and blocked from HTTP serving (`403 Forbidden`).

## Upgraded Architecture: Chapter Notes vs. Dedicated Classroom

- **Chapter Notes (`#page-tutor`, default tab):** Permanent chapter-wise reference notes containing definitions, formulas, core purpose, worked reference patterns, important questions, and exam traps — with a one-click **`Enter Classroom`** button.
- **Dedicated Classroom (`#page-classroom`):** Full-page digital classroom featuring:
  - Normal and **Fullscreen** viewing modes (browser Fullscreen API + CSS fallback).
  - Large interactive teaching board rendering **Prerequisites**, **Definitions**, **WHY-before-HOW intuition**, **Focus Question**, **Given/Asked**, **Formulas**, **Diagrams**, **Tables**, **Progressive Steps**, **NCERT / Board / Competency Examples**, **Checkpoint**, **Hint**, **Common Mistakes**, **Final Answer**, and **Follow-Up Competency Question**.
  - All 9 interactive controls: **Previous Step**, **Next Step**, **Hint**, **Pause / Resume**, **Show Final Answer**, **Common Mistakes**, **Checkpoint**, **My Notes**, and **Fullscreen**.
  - **Gemini-First Teaching:** When your backend (`node server.js` with `GEMINI_API_KEY` in `.env`) is reachable and configured, every student question calls Gemini first to generate a **fresh, dynamic structured lesson** in Hinglish with English technical terms. Pre-made sessions in `data/sessions-library.js` are used **only as a fallback** when Gemini is offline, unconfigured, rate-limited, or returns a malformed response (always flagged with a clear fallback banner).
  - **Validation on Both Sides:** Both `server.js` (`validateAndNormalizeSession`) and `script.js` (`validateClientSession`) validate Gemini's JSON payload before rendering so malformed responses never break the interface.

### Local Testing Instructions
1. Keep your existing local `.env` file with `GEMINI_API_KEY` untouched (never share or upload `.env`).
2. Run syntax & backend self-tests:
   ```bash
   node --check server.js && node --check script.js && node --check test-backend.js
   npm run test:backend
   ```
3. Start the server:
   ```bash
   node server.js
   ```
4. Open `http://localhost:3000`:
   - Confirm **`Gemini Ready`** appears in the status badge.
   - Click any subject → chapter → **`Chapter Notes`** loads permanent references.
   - Click **`ENTER CLASSROOM`** (or **Classroom** in the top nav) and ask:  
     `Teach me the Fundamental Theorem of Arithmetic`
   - Test **Next Step**, **Previous Step**, **Hint**, **Pause / Resume**, **Show Final Answer**, **Common Mistakes**, **Checkpoint**, **My Notes**, and **Fullscreen**.
