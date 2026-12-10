# Asking the Right Questions

**Pause, then judge.**

> **Language:** [English](README.md) · [中文](README.zh-CN.md)

A bilingual critical-thinking practice set based on *Asking the Right Questions* (12th edition). It turns 13 chapters into **35 short exercises** — not to memorise fallacy names, but to practise how far a piece of evidence really supports a conclusion.

- **Data-driven**: every exercise is a plain JSON file + a bilingual text pack. Contributors can add content without touching engine code.
- **Bilingual**: full EN / ZH support via semantic-anchor matching.
- **Local-first**: no sign-up; progress stays on this device and can be cleared at any time.
- **Hints without punishment**: hints are learning scaffolds and do not reduce scores. Replays keep the best score for an exercise.
- **Zero backend**: 100% client-side, deployable to any static host (GitHub Pages included).

🌐 **Live Demo**: <https://miststride.github.io/ask-the-right-questions/>

## ✨ Features

- **A gentle first step**: first-time visitors can try one workplace scenario, go back, or skip directly to the route.
- **Practise actions, not labels**: five methods cover all 13 chapters—structure, evidence, range, data, and pausing before reaction.
- **Graded judgment, not binary trivia**: answers can be a direct hit, a plausible near-miss, or a true miss. Feedback explains what was useful and what is still untested.
- **Content fully decoupled from engines**: an exercise = one logic JSON + one i18n text pack (EN/ZH).
- **Practice coverage, not a diagnosis**: the local record shows which topics you have practised without assigning a personality or ability label.
- **Quality rules enforced as code**: Zod, semantic-anchor checks, and a cross-engine gray-area content audit run before every production build.

## Why this project exists

Information is abundant; sound judgment still takes time. News, dashboards, sales claims, and workplace proposals can contain real facts while reaching a conclusion that is too strong. The book's method provides a repeatable set of questions: identify the conclusion, test its reasons, inspect the source, look for rival causes, and ask what information is missing.

The hard part is transferring that checklist into the moment of judgment. This project turns each method into an interaction, makes the learner commit to a choice, and then explains the gap between a useful question and a decisive one.

## 🧩 The Five Thinking Engines

| Method | Practice | What you do | Chapters |
|---|---|---|---|
| **Argument structure** | Find claims, reasons, assumptions, and omissions | Locate each part of a short argument | 2 / 3 / 5 / 11 |
| **Evidence check** | Check sources, reasoning, and rival causes | Use complementary questions to test a claim | 6 / 7 / 8 / 9 |
| **Range check** | Make vague words and conclusions precise | Place a slider where the evidence supports it | 4 / 12 |
| **Data check** | Find statistical distortions in charts | Inspect axes, denominators, samples, and comparisons | 10 |
| **Pause and review** | Notice emotion and confirmation bias | Pause, then choose a response that checks the facts | 1 / 13 |

## 🛠 Tech Stack

React 19 · TypeScript · Vite · Tailwind CSS 4 · Zustand · Framer Motion · React Router · Zod

## 🚀 Getting Started (Local Dev)

```bash
npm install
npm run dev        # http://localhost:5173
npm run lint       # static checks
npm test           # Vitest unit + content-contract tests
npm run audit:content # gray-area question quality gate only
npm run build      # validated production build → docs/
npm run test:e2e   # build + onboarding and five-engine Playwright smoke tests
npm run preview    # GitHub Pages-path production preview
```

> Note: the project uses **hash routing** (`/#/level/...`) so it works on any static host without server-side fallback config.

## 🌐 Deploy to GitHub Pages

The repo is already configured to build with `base: '/<repo-name>/'`, so any of the following works.

### Option A — Deploy from a branch (simplest, no Actions)

This project commits its **build output into `docs/`** (see `vite.config.ts` → `build.outDir`), so branch deployment works out of the box:

1. Push the project to GitHub (it must be **public** for free Pages).
2. Go to your repo → **Settings → Pages** (left sidebar).
3. Under **Build and deployment** → **Source**, select **Deploy from a branch**.
4. Choose branch **`main`** and folder **`/docs`**, click **Save**.
5. Wait 1–2 minutes. Your site appears at:
   `https://<your-username>.github.io/<repo-name>/`
   e.g. `https://miststride.github.io/ask-the-right-questions/`

> After changing code, rebuild and commit the new output: `npm run build && git add docs && git commit && git push`.
> (Folder `/ (root)` publishes the raw source and will show a blank page — always use `/docs`.)

### CI — quality gate

The repo ships `.github/workflows/deploy.yml` as a **quality gate**: every push and pull request to `main`
runs lint, Vitest, the validated production build, and a five-engine Playwright smoke test against the Pages-path preview.
You don't need to use GitHub Actions for deployment — Option A above is the live mechanism.

### Troubleshooting — blank page

A blank page on GitHub Pages almost always means **asset paths are wrong** (the app loads but can't find its JS/CSS).

- If your repo is NOT named `ask-the-right-questions`, change `base` in `vite.config.ts` to match your repo name (e.g. `base: '/my-repo-name/'`).
- Use **hash routing** (already enabled) — never BrowserRouter on static hosts without a fallback.
- After changing config, rebuild (`npm run build`) and re-push; Pages rebuilds automatically.

## 📁 Project Structure

```
src/
├── engines/        # The 5 game engines (each: components + logic hook + i18n)
│   ├── xray/       # Engine A — argument scanner
│   ├── courtroom/  # Engine B — cross-examination
│   ├── scale/      # Engine C — spectrum calibration
│   ├── defusal/    # Engine D — chart defusal
│   └── tamer/      # Engine E — elephant taming
├── content/levels/ # ALL level content (JSON + i18n) — contributors edit only this
├── schema/         # Zod schemas that validate every level at build time
├── store/          # Zustand: progress (localStorage) + settings + UI
├── pages/          # Home / Chapter / Level / Profile
└── components/     # Shared UI (feedback toast, hints, complete modal, radar chart)
```

## 🤝 Contributing a Level

**The easy way — scaffold CLI (recommended):**

```bash
npm run new-level                      # interactive
npm run new-level -- xray 4            # engine + chapter
```

This generates a valid template (`level-<N>.json` + `.i18n.json`) with the right structure
for the engine you picked — you just fill in the text (both EN and ZH) and it validates.

**Or copy an existing level:**
1. Copy an existing level folder under `src/content/levels/<chapter>/`.
2. Edit `level-01.json` (structure & rules) and `level-01.i18n.json` (EN/ZH texts).
3. Run `npm run build` — Zod + anchor validation reports any error clearly.
4. Open a Pull Request. That's it — no engine knowledge required.

Full guide, issue templates, and engineering rules: see **[CONTRIBUTING.md](CONTRIBUTING.md)**.

The editorial standard for non-obvious questions lives in **[design/CONTENT-QUALITY-RUBRIC.md](design/CONTENT-QUALITY-RUBRIC.md)**. Human-factors decisions are documented in **[design/HUMAN-FACTORS.md](design/HUMAN-FACTORS.md)**; engine design docs also live in `design/`.

## 📄 License

MIT
