# Frontend portfolio — process & structure

A personal portfolio site for an entry-level frontend developer. It focuses on **how** you think and work: reasoning behind implementation choices, code structure, trade-offs, and limitations — not flashy visuals or overstated skills.

**Target audience:** Hiring managers, frontend engineers, and technical leads who want to evaluate mindset, growth potential, and working style.

## What’s in the repo

- **`index.html`** — Single-page structure: intro (with profile photo), “How I think,” projects, limitations, direction. Semantic HTML and ARIA where helpful.
- **`styles/main.css`** — Layout and typography. Responsive, document-like, minimal animation. CSS custom properties for colors and spacing; BEM-style class names.
- **`scripts/main.js`** — Minimal script (focus for anchor links; **프로젝트** 클릭 시 `projects.json`에서 목록을 불러와 렌더링).
- **`projects.json`** — 프로젝트 목록 소스. 내비에서 "프로젝트"를 클릭하면 이 파일을 불러와 섹션을 채웁니다.
- **`images/`** — Add your profile photo as `profile.jpg` (see `images/README.md`).

## Running locally

Open `index.html` in a browser, or use a simple static server:

```bash
# Examples (if you have these installed):
npx serve .
# or
python -m http.server 8000
```

No build step is required.

## What to customize

1. **Profile photo** — Add `images/profile.jpg` (square, ~240×240px or larger, calm/neutral style).
2. **Intro text** — Replace the heading and paragraphs in the `#intro` section with your own.
3. **“How I think”** — Adjust the list and paragraphs to match your actual priorities (structure, maintainability, requirements, etc.).
4. **Projects** — **방법 A:** `projects.json`을 수정해 프로젝트 배열을 채우면, 내비 "프로젝트" 클릭 시 해당 목록이 표시됩니다. `index.html`의 `body`에 `data-projects-url="projects.json"`이 있으면 같은 경로의 JSON을 불러옵니다. GitHub 다른 저장소에서 불러오려면 `data-projects-url="https://raw.githubusercontent.com/OWNER/REPO/BRANCH/projects.json"`처럼 전체 URL을 넣으면 됩니다. **방법 B:** JSON 없이 HTML만 쓸 경우, `#projects-list` 안의 `<article class="project">` 블록을 복사해 각 프로젝트를 채우면 됩니다.
5. **Limitations** — Keep this section honest; update as your experience grows.
6. **Direction** — Update with your real plans and how you’ll extend the site over time.
7. **Footer** — Optionally add “Last updated” date or contact link.

## Design choices (for reviewers)

- **No framework** — Vanilla HTML/CSS/JS to keep the codebase readable and to show structure without tooling.
- **Document-first layout** — Narrow measure, clear headings, stable hierarchy so content is easy to scan.
- **Minimal animation** — Only `scroll-behavior: smooth` for in-page links; no decorative motion.
- **Responsive** — Intro stacks on small screens; nav wraps; typography and spacing scale with viewport.
- **Accessibility** — Semantic sections, `aria-labelledby` where useful, focus-visible styles, and optional focus management after anchor navigation.

Success for this portfolio = reviewers can understand how you think and ask follow-up questions. It’s meant to be clear and honest, not impressive for its own sake.
