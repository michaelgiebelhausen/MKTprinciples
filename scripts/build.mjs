import { cp, mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { course, chapters, schedule, modules, milestones, oralExamWindow, weekAnchor } from "../content/course.mjs";
import { assignments, policies } from "../content/guides.mjs";
import { weeklyEvidence, weeklyPrompts, weeklyWorkflow } from "../content/weekly.mjs";
import { knowledge, prompts } from "../content/knowledge.mjs";
import clips from "../content/clips.json" with { type: "json" };

const output = new URL("../dist/", import.meta.url);
const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const escape = value => String(value).replace(/[&<>"']/g, character => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;",
})[character]);

function date(iso) {
  return `${months[Number(iso.slice(5, 7)) - 1]} ${Number(iso.slice(8))}`;
}

function range(start, end) {
  if (start === end) return date(start);
  return `${date(start)}–${start.slice(5, 7) === end.slice(5, 7) ? Number(end.slice(8)) : date(end)}`;
}

function dateTime(iso) {
  return `<time datetime="${iso}T23:59:00">${date(iso)}</time>`;
}

function writePage(path, body) {
  return write(new URL(path, output), body);
}

async function write(file, body) {
  await mkdir(new URL("./", file), { recursive: true });
  await writeFile(file, body);
}

function link(href, label, className = "") {
  return `<a ${className ? `class="${escape(className)}"` : ""} href="${escape(href)}">${escape(label)}</a>`;
}

function sectionHeading(title, summary, id) {
  return `<div class="section-heading"><h2 id="${id}">${escape(title)}</h2>${summary ? `<p>${escape(summary)}</p>` : ""}</div>`;
}

function layout(title, body, current = "", description = "The weekly schedule, assignments and course policies for Clemson MKT 3010, Spring 2027.") {
  const nav = [
    ["schedule", "/#schedule", "Schedule"], ["projects", "/projects/", "Projects"],
    ["policies", "/policies/", "Course policies"], ["ask", "/ask/", "Ask AI Prof.G"],
  ];
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="${escape(description)}">
  <meta name="theme-color" content="#2e1a47">
  ${course.status === "Draft" ? '<meta name="robots" content="noindex">' : ""}
  <meta property="og:site_name" content="${course.siteName}">
  <title>${escape(title)} · ${course.siteName}</title>
  <link rel="stylesheet" href="/assets/tokens.css">
  <link rel="stylesheet" href="/assets/site.css">
  <script type="module" src="/assets/site.mjs"></script>
</head>
<body>
<a class="skip" href="#main">Skip to main content</a>
<header class="masthead">
  <div class="wrap masthead-inner">
    <a class="wordmark" href="/" aria-label="MKTp home"><span aria-hidden="true" class="wordmark-main">MKT</span><span aria-hidden="true" class="wordmark-p">p</span></a>
    <nav aria-label="Course navigation" class="top-nav">
      ${nav.map(([key, href, label]) => `<a href="${href}"${key === current ? ' aria-current="page"' : ""}>${label}</a>`).join("")}
      ${link(course.canvas, "Canvas ↗", "canvas-link")}
    </nav>
  </div>
</header>
<main id="main">${body}</main>
<footer class="footer">
  <div class="wrap footer-inner">
    <div class="footer-identity">
      <img src="/assets/clemson-university-wordmark.png" alt="Clemson University" width="226" height="53" loading="lazy">
      <div><b>${course.siteName} · ${course.term}</b><p>${course.number} · Principles of Marketing · ${course.instructor}</p></div>
    </div>
    <nav aria-label="Course support">${link(course.canvasInbox, "Private matters · Canvas Inbox")} ${link(course.email, "Content questions · Email Prof. G")}</nav>
  </div>
</footer>
</body>
</html>`;
}

function hero() {
  return `<header class="hero themed" data-cc-theme="diploma">
    <div class="wrap hero-grid">
      <div class="hero-content">
        <span class="eyebrow term">${course.number} <span aria-hidden="true">/</span> ${course.term}</span>
        <h1>Principles of<br> <em>Marketing</em></h1>
        <p class="hero-lead">Take one business from a customer problem to a working storefront.</p>
        <div class="hero-links">
          ${link("#schedule", "Open the schedule ↓", "action action-orange schedule-start")}
          ${link("#week-2027-01-06", "Start with orientation", "text-link hero-week")}
        </div>
        <p class="hero-meta">Section ${course.section} · Asynchronous · ${course.instructor}</p>
      </div>
      <div class="hero-scene">
        <figure class="campus-shot">
          <div class="campus-frame">
            <img class="campus-image" src="/assets/clemson-bowman.webp"
              srcset="/assets/clemson-bowman-small.webp 760w, /assets/clemson-bowman.webp 1640w"
              sizes="(max-width: 680px) 92vw, (max-width: 1344px) 51vw, 655px"
              alt="Tillman Hall rises behind Bowman Field on Clemson’s campus"
              width="1640" height="954" fetchpriority="high">
          </div>
          <figcaption>
            <span>Bowman Field, Clemson</span>
            <span>${link("https://commons.wikimedia.org/wiki/File:TillmanHallBowmanCLM.jpg", "Excel23")} · ${link("https://creativecommons.org/licenses/by-sa/4.0/", "CC BY-SA 4.0")}</span>
          </figcaption>
        </figure>
        <figure class="case-inset">
          <div class="case-frame">
            <img src="/assets/citrus-study.webp" alt="Blood orange, lemon and an unbranded mixer pouch" width="950" height="1188" decoding="async">
          </div>
          <figcaption>${link(course.caseStudy, "Citrus Bunny ↗")}</figcaption>
        </figure>
      </div>
    </div>
  </header>
  <nav class="wrap chapters-nav" aria-label="Jump to a chapter">
    ${chapters.map(chapter => `<a href="#${chapter.id}"><strong>${chapter.label}</strong><span>${chapter.action}</span><span class="chapter-arrow" aria-hidden="true">↘</span></a>`).join("")}
  </nav>`;
}

function eventRow(entry) {
  const more = entry.id === "orientation" ? link("/orientation/", "Open orientation →", "row-action") : "";
  return `<article class="week event" id="${weekAnchor(entry)}" data-start="${entry.start}" data-end="${entry.end}">
    <div class="week-when"><p class="week-dates">${range(entry.start, entry.end)}</p><p class="small-label">${escape(entry.kind)}</p><span class="current-label" hidden></span></div>
    <div><h3>${escape(entry.title)}</h3><p>${escape(entry.work)}</p>${more}</div>
  </article>`;
}

function moduleRow(entry) {
  const page = `/modules/${entry.id}/`;
  return `<article class="week module-week" id="${weekAnchor(entry)}" data-start="${entry.start}" data-end="${entry.end}">
    <div class="week-when">
      <p class="week-dates">${range(entry.start, entry.end)}</p>
      <p class="small-label">Module ${entry.id}</p>
      <span class="current-label" hidden></span>
    </div>
    <div class="week-topic">
      <h3>${link(page, entry.title)}</h3>
      <p>${escape(entry.question)}</p>
      <p class="week-work">${escape(entry.work)}</p>
      <nav class="resources" aria-label="Module ${entry.id} resources">
        ${link(page + "#presentation", "Presentation", "resource")}
        ${link(page + "#short-lessons", "Short lessons", "resource")}
        ${link(page + "#reading", "Reading", "resource")}
        ${link(page + "#notebooklm", "NotebookLM assignment", "resource")}
      </nav>
      ${milestones.filter(item => item.week === entry.id).map(item => `<a class="milestone" href="${item.href}"><b>${escape(item.title)}</b><span>${escape(item.dates)}</span></a>`).join("")}
    </div>
    <dl class="due-block"><div><dt>Due</dt><dd>${dateTime(entry.due)}</dd></div><div><dt>Closes</dt><dd>${dateTime(entry.close)}</dd></div></dl>
  </article>`;
}

const chapterImages = {
  product: {
    file: "prototype-bench.webp",
    alt: "Hands compare a paper sampler, a small jar, and a folded orange carton on a prototyping table",
    caption: "Three ways to solve the same customer problem",
  },
  promotion: {
    file: "street-campaign.webp",
    alt: "An outdoor poster featuring a blood orange and its peel catches the light at a bus stop",
    caption: "One visual promise in a busy street",
  },
  place: {
    file: "packing-bench.webp",
    alt: "Hands close a kraft shipping box holding citrus mix sachets",
    caption: "The point where the storefront becomes delivery",
  },
};

function chapterVisual(id) {
  if (id === "price") return `<figure class="price-example" aria-label="Simulated citrus bundle contribution rises from $720 to $768">
    <figcaption>Simulated citrus bundle · Total contribution</figcaption>
    <dl>
      <div><dt>$30 × 40 bundles</dt><dd>$720</dd></div>
      <div><dt>$36 × 32 bundles</dt><dd>$768</dd></div>
    </dl>
  </figure>`;
  const image = chapterImages[id];
  return `<figure class="chapter-photo">
    <div class="chapter-frame"><img src="/assets/${image.file}" alt="${escape(image.alt)}" width="1200" height="800" loading="lazy" decoding="async"></div>
    <figcaption>${escape(image.caption)}</figcaption>
  </figure>`;
}

function chapterBlock(chapter) {
  const theme = chapter.id === "price" ? ' data-cc-theme="orange"' : chapter.id === "place" ? ' data-cc-theme="diploma"' : "";
  return `<section id="${chapter.id}" class="chapter" aria-labelledby="${chapter.id}-title">
    <header class="chapter-open themed ${chapter.id}"${theme}>
      <div class="chapter-copy">
        <p class="small-label">Modules ${chapter.modules}</p>
        <h3 id="${chapter.id}-title">${chapter.label}</h3>
        <p class="chapter-question">${escape(chapter.question)}</p>
        <p class="case-detail">${escape(chapter.case)}</p>
      </div>
      ${chapterVisual(chapter.id)}
    </header>
    ${schedule.filter(entry => entry.chapter === chapter.id).map(entry => entry.kind === "module" ? moduleRow(entry) : eventRow(entry)).join("")}
  </section>`;
}

function examBlock({ id, title, placement, window, dateNote, details, links, calendarWeek = false }) {
  const weekAttributes = calendarWeek ? ` data-start="${window.start}" data-end="${window.end}"` : "";
  return `<section class="exam-band themed" data-cc-theme="diploma" id="${id}" aria-labelledby="${id}-title"${weekAttributes}>
    <div class="wrap exam-band-inner">
      <header>
        <p class="eyebrow">${escape(placement)}</p>
        <h3 id="${id}-title">${escape(title)}</h3>
        <p class="exam-window"><strong>${range(window.start, window.end)}</strong> <span>${escape(dateNote)}</span></p>
        ${calendarWeek ? '<span class="current-label" hidden></span>' : ""}
      </header>
      <div class="exam-band-copy">
        ${details.map(({ label, explanation }) => `<div class="exam-detail"><h4>${escape(label)}</h4><p>${escape(explanation)}</p></div>`).join("")}
        <div class="exam-links">${links.map(([href, label]) => link(href, label)).join("")}</div>
      </div>
    </div>
  </section>`;
}

const finalsWeek = schedule.find(entry => entry.id === "finals");
const finalsAnchor = weekAnchor(finalsWeek);
const oralBand = examBlock({
  id: "exam-1",
  title: "Exam 1",
  placement: "After Product and Price",
  window: oralExamWindow,
  dateNote: "Proposed recording window",
  details: [{ label: "Recorded oral exam · Modules 01–06", explanation: "Apply a first-half marketing concept to a new situation. Record your response and submit it privately in Canvas." }],
  links: [["/policies/#exams", "Exam 1 details →"], [course.canvas, "Open Canvas ↗"]],
});
const finalsBand = examBlock({
  id: finalsAnchor,
  title: "Final exam",
  placement: "After Promotion and Place",
  window: finalsWeek,
  dateNote: "Finals week · Exact slot pending",
  details: [
    { label: "Required · Exam 2", explanation: "Everyone takes Exam 2 on Promotion and Place, modules 07–12." },
    { label: "Optional · Exam 1 makeup or retake", explanation: "Take this separate assessment on Product and Price, modules 01–06, if you missed the recording or want another chance. If you take both, the higher score counts for Exam 1." },
  ],
  links: [["/policies/#exams", "Finals details →"], ["/policies/#respondus", "Respondus setup →"]],
  calendarWeek: true,
});

const home = `${hero()}
<section class="schedule" id="schedule" aria-labelledby="schedule-title">
  <div class="wrap">
    ${sectionHeading("Semester schedule", "Spring 2027 · Course planning draft", "schedule-title")}
    <div class="schedule-note">
      <p>Each module opens as a set. The listed due and close times are both <strong>${course.weeklyTime}</strong> for the NotebookLM exchange and Canvas quiz. ${link("/policies/#weekly-work", "Weekly work and late submissions")}</p>
      <nav class="exam-jumps" aria-label="Exam and calendar links">
        ${link("#exam-1", "Exam 1 ↓")}
        ${link(`#${finalsAnchor}`, "Final exam ↓")}
        ${link(course.calendar, "Academic calendar ↗")}
      </nav>
    </div>
    ${eventRow(schedule[0])}
    ${chapters.slice(0, 2).map(chapterBlock).join("")}
  </div>
  ${oralBand}
  <div class="wrap">
    ${chapters.slice(2).map(chapterBlock).join("")}
  </div>
  ${finalsBand}
</section>
<section class="wrap bottom-links" aria-label="Course next steps">
  ${link("/projects/", "Read the project briefs →")}
  ${link("/policies/", "Check course policies →")}
  ${link("/ask/", "Ask AI Prof.G →")}
</section>`;

function pageIntro(eyebrow, title, summary, extra = "") {
  return `<header class="page-intro themed" data-cc-theme="diploma"><div class="wrap">
    <p class="eyebrow">${escape(eyebrow)}</p><h1>${escape(title)}</h1><p class="page-lead">${escape(summary)}</p>${extra}
  </div></header>`;
}

function clipList(id) {
  const group = clips[id];
  return `<ol class="clip-list">${group.map(clip => `<li>
    <span class="clip-code" aria-hidden="true">${escape(clip.id.toUpperCase())}</span>
    <div>${clip.url ? link(clip.url, clip.title) : `<b>${escape(clip.title)}</b>`}
    ${clip.transcript ? link(clip.transcript, "Transcript") : (clip.url ? "" : '<span>Recording not yet posted</span>')}</div>
  </li>`).join("")}</ol>`;
}

function deck(entry, chapter) {
  const slides = [[entry.question, entry.work], ...entry.slides];
  return `<section class="deck-section" id="presentation" aria-labelledby="presentation-title">
    ${sectionHeading("Presentation", "Read in order or enter presentation mode.", "presentation-title")}
    <button type="button" class="action action-light deck-toggle" hidden>Enter presentation mode</button>
    <div class="deck">
      ${slides.map(([title, text], index) => `<article class="slide themed" id="slide-${index + 1}" data-slide="${index + 1}" ${index % 3 === 0 ? 'data-cc-theme="diploma"' : index % 3 === 2 ? 'data-cc-theme="orange"' : ""}>
        <p class="small-label">${chapter.label} · ${index + 1} of ${slides.length}</p>
        <h3 tabindex="-1">${escape(title)}</h3><p class="slide-copy">${escape(text)}</p>
        <div class="slide-links">
          ${index === 0 ? "" : link(`#slide-${index}`, "← Previous", "slide-jump")}
          ${index === slides.length - 1 ? link("#short-lessons", "Short lessons →", "slide-close") : link(`#slide-${index + 2}`, "Next →", "slide-jump")}
        </div>
      </article>`).join("")}
    </div>
  </section>`;
}

function modulePage(entry) {
  const chapter = chapters.find(item => item.id === entry.chapter);
  return `${pageIntro(`${chapter.label} / Module ${entry.id} / ${range(entry.start, entry.end)}`, entry.title, entry.question, `<p class="page-return">${link(`/#${weekAnchor(entry)}`, "← Back to the schedule")}</p>`)}
<div class="wrap content-grid">
  <aside class="contents" aria-label="Module sections">
    <p class="small-label">This module</p>
    ${[["#weekly-checklist", "Weekly checklist"], ["#reading", "Reading"], ["#presentation", "Presentation"], ["#short-lessons", "Short lessons"], ["#notebooklm", "NotebookLM assignment"]].map(([href, label]) => link(href, label)).join("")}
  </aside>
  <div class="main-column">
    <section class="module-intro" id="weekly-checklist">
      <h2>Weekly checklist</h2>
      <p>${escape(entry.work)}</p>
      <ol><li>Review the reading and presentation below.</li><li>${link("#notebooklm", "Complete this module’s NotebookLM assignment")}, then upload your evidence in Canvas.</li><li>Complete the quiz and verify both submission receipts in Canvas.</li></ol>
      <p><b>Due ${dateTime(entry.due)} · Closes ${dateTime(entry.close)}</b><br>${course.weeklyTime} on both dates.</p>
      ${link(course.canvas, "Open Canvas ↗", "action action-light")}
    </section>
    <section class="reading" id="reading"><h2>Reading</h2><p>${escape(entry.reading)} · ${link(course.textbook, "OpenStax Principles of Marketing ↗")}</p></section>
    ${deck(entry, chapter)}
    <section id="short-lessons" class="short-lessons">
      ${sectionHeading("Short lessons", "Planned recordings for this module.", "short-lessons-title")}
      ${clipList(entry.id)}
    </section>
    <section class="guide-section" id="notebooklm" aria-labelledby="notebooklm-title">
      <p class="small-label">Module ${entry.id} · Weekly assignment</p>
      <h2 id="notebooklm-title">NotebookLM assignment</h2>
      <h3>Questions for this topic</h3>
      <ol>${weeklyPrompts[entry.id].map(prompt => `<li>${escape(prompt)}</li>`).join("")}</ol>
      <h3>Save and turn in your work</h3>
      <ol>${weeklyWorkflow.map(step => `<li>${escape(step)}</li>`).join("")}</ol>
      <h3>What earns the four evidence points</h3>
      <ul>${weeklyEvidence.map(criterion => `<li>${escape(criterion)}</li>`).join("")}</ul>
      <p><strong>Due ${dateTime(entry.due)} · Closes ${dateTime(entry.close)}</strong><br>${course.weeklyTime} on both dates.</p>
      <div class="page-actions">${link(course.canvas, "Submit in Canvas ↗", "action action-light")} ${link("/policies/#weekly-work", "Weekly work and late submissions")}</div>
    </section>
  </div>
</div>`;
}

const orientation = `${pageIntro("January 6–10 / Ungraded", "Start here", "See how the four Ps connect, then practice the tools you’ll use all semester.")}
<div class="wrap guide-content">
  <section><h2>Get oriented</h2><ol>
    <li>Visit ${link(course.caseStudy, "Citrus Bunny")}. Identify the offer, its price, the message, and how a buyer gets it.</li>
    <li>Practice a question and follow-up in the approved study notebook, save the exchange, and check your quiz and upload receipts.</li>
    <li>Run the private recording practice in Canvas, replay it, and check your audio.</li>
    <li>Read the ${link("/projects/", "two project briefs")} and ${link("/policies/", "course policies")}.</li>
  </ol>${link(course.canvas, "Open Canvas ↗", "action action-light")}</section>
  <section><h2>Short lessons</h2><p>Planned orientation recordings.</p>${clipList("00")}</section>
  <p>${link("/#schedule", "← Return to the schedule")}</p>
</div>`;

function assignmentDetails(item) {
  return `<section class="guide-section" id="${item.id}">
    <p class="small-label">${item.label} · 20% of the course</p>
    <h2>${item.title}</h2><p class="guide-lead">${item.question} ${item.summary}</p>
    <p class="brief-dates"><strong>Proposed due ${dateTime(item.due)} · Proposed close ${dateTime(item.close)}</strong><br>${course.weeklyTime}. Confirm the extension of the weekly late rule to projects in Canvas.</p>
    <h3>Instructions</h3><ol>${item.steps.map(step => `<li>${escape(step)}</li>`).join("")}</ol>
    <h3>What to turn in</h3><p>${escape(item.handIn)}</p>
    <h3>Grading rubric</h3>
    <table class="rubric"><caption>${item.label} · 100 points</caption><thead><tr><th scope="col">Page</th><th scope="col">Criteria</th><th scope="col">Pts</th></tr></thead>
      <tbody>${item.rubric.map(([page, label, points]) => `<tr><td>${page}</td><td>${escape(label)}</td><td>${points}</td></tr>`).join("")}</tbody>
    </table>
    <div class="page-actions">${link(course.canvas, "Find the assignment in Canvas ↗", "action action-light")} ${link(`/modules/${item.module}/`, `Open Module ${item.module} →`)}</div>
  </section>`;
}

const projectsPage = `${pageIntro("Spring 2027 / Course planning draft", "Projects", "Make the case for an offer, then build and test how a customer would buy it.")}
<div class="wrap content-grid">
  <nav class="contents" aria-label="Projects"><p class="small-label">Project briefs</p>${assignments.map(item => link(`#${item.id}`, item.title)).join("")}</nav>
  <div class="main-column">
    <p class="source-note">Submit both projects in Canvas. Save the context and skill files from the marketing plan so you can reuse them in your storefront. Each project counts for 20% of your course grade.</p>
    ${assignments.map(assignmentDetails).join("")}
  </div>
</div>`;

const policiesPage = `${pageIntro("Spring 2027 / Course planning draft", "Course policies", "Check the weekly routine, how grades are calculated, and where to go for individual help.")}
<div class="wrap content-grid">
  <nav class="contents" aria-label="Policy sections"><p class="small-label">On this page</p>${policies.map(item => link(`#${item.id}`, item.title)).join("")}</nav>
  <div class="main-column">
    <p class="source-note">Submit all course work in Canvas. For the official syllabus and your individual dates, open ${link(course.canvas, "Canvas and Simple Syllabus")}.</p>
    ${policies.map(item => `<section class="guide-section" id="${item.id}"><h2>${escape(item.title)}</h2>${item.paragraphs.map(paragraph => `<p>${escape(paragraph)}</p>`).join("")}
      ${item.id === "accessibility" ? `<p>${link("https://www.clemson.edu/academics/student-accessibility-services/", "Student Accessibility Services ↗")}</p>` : ""}
      ${item.id === "ai-use" ? `<p>${link("https://www.clemson.edu/ai/guidelines/", "Clemson generative AI guidelines ↗")}</p>` : ""}
      ${item.id === "exams" ? `<p>${link("#respondus", "Respondus Monitor exam setup")}</p>` : ""}
      ${item.id === "respondus" ? `<p>${link("https://www.clemson.edu/odlt/tools/academic-integrity.html", "Clemson’s Respondus guide ↗")}</p>` : ""}
      ${item.id === "review" ? `<p>${link(course.email, "Email Prof. G about course content")} · ${link(course.canvasInbox, "Open Canvas Inbox for private matters")}</p>` : ""}
    </section>`).join("")}
  </div>
</div>`;

const askPage = `${pageIntro("MKT 3010 / Course help", "Ask AI Prof.G", "Ask about a marketing concept or find a course rule. Each answer points back to course material.")}
<div class="wrap ask-grid">
  <section class="chat" aria-labelledby="chat-title">
    <h2 id="chat-title">What are you working on?</h2>
    <div id="chat-transcript" role="log" aria-label="Conversation" aria-live="polite" aria-relevant="additions"></div>
    <div class="prompt-list" hidden>${prompts.map(prompt => `<button type="button" class="suggestion">${escape(prompt)}</button>`).join("")}</div>
    <form id="chat-form" hidden>
      <label for="question">Your question</label>
      <div class="composer"><input id="question" name="question" maxlength="400" required placeholder="Type a course question"><button class="action action-orange" type="submit">Ask</button></div>
      <p class="composer-note">Use Canvas for questions about your grades, accommodations, or other personal details.</p>
      <p id="chat-status" role="status"></p>
    </form>
    <noscript><p>Browse the ${link("/policies/", "course policies")} and ${link("/#schedule", "schedule")} for answers.</p></noscript>
  </section>
  <aside class="ask-side"><h2>Course sources</h2>
    ${link("/#schedule", "Semester schedule")}${link("/projects/", "Project instructions")}${link("/policies/", "Course policies and exams")}
    <h3>Talk to Prof. G</h3>
    <p>${link(course.email, "Email mgiebel@clemson.edu")} for content questions.</p>
    <p>Use ${link(course.canvasInbox, "Canvas Inbox")} for private matters such as missed exams or accommodations.</p>
  </aside>
</div>`;

await mkdir(output, { recursive: true });
await cp(new URL("../site/assets/", import.meta.url), new URL("assets/", output), { recursive: true });
await cp(new URL("../src/retrieve.mjs", import.meta.url), new URL("assets/retrieve.mjs", output));
await Promise.all([
  writePage("index.html", layout("Principles of Marketing", home, "schedule")),
  writePage("projects/index.html", layout("Projects", projectsPage, "projects")),
  writePage("assignments/index.html", layout("Projects", projectsPage, "projects")),
  writePage("policies/index.html", layout("Course policies", policiesPage, "policies")),
  writePage("ask/index.html", layout("Ask AI Prof.G", askPage, "ask")),
  writePage("orientation/index.html", layout("Orientation", orientation)),
  writePage("404.html", layout("Page not found", `<div class="wrap guide-content"><h1>Page not found</h1><p>${link("/#schedule", "Return to the schedule")}</p></div>`)),
  writePage("assets/course-sources.json", JSON.stringify(knowledge)),
  ...modules.map(entry => writePage(join("modules", entry.id, "index.html").replaceAll("\\", "/"), layout(entry.title, modulePage(entry)))),
]);
console.log(`Built ${modules.length} module presentations and ${schedule.length} calendar rows.`);
