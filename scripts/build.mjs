import { cp, mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { course, halves, overview, schedule, modules, weekAnchor } from "../content/course.mjs";
import { knowledge, prompts, projects, components } from "../content/knowledge.mjs";
import { coolerCases } from "../content/cooler-cases.mjs";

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

function layout(title, body, current = "", description = "The weekly schedule, assignments and exam schedule for Clemson MKT 3010, Spring 2027.") {
  const nav = [
    ["schedule", "/#schedule", "Schedule"], ["projects", "/projects/", "Projects"],
    ["grading", "/grading/", "Grading"], ["policies", "/policies/", "Exams and contact"], ["ask", "/ask/", "Ask AI Prof.G"],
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
      <div><b>${course.siteName} · ${course.term} ${course.status === "Draft" ? "· Planning draft" : ""}</b><p>${course.number} · Principles of Marketing · ${course.instructor}</p></div>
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
        <p class="hero-lead">Learn marketing through the cooler wars. Build a business of your own.</p>
        <div class="hero-links">
          ${link("#schedule", "Open the schedule ↓", "action action-orange schedule-start")}
          ${link("#week-2027-01-06", "Start with orientation", "text-link hero-week")}
        </div>
        <p class="hero-meta">Section ${course.section} · Asynchronous · ${course.instructor}</p>
        <p class="hero-case">${link("/cooler-wars/", "Explore the cooler wars →", "text-link")}</p>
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
            <img src="/assets/cooler-study.jpg" alt="Illustration of a white YETI cooler on a lakeside dock" width="1536" height="1024" decoding="async">
          </div>
          <figcaption>${link(course.caseStudy, "YETI coolers ↗")}</figcaption>
        </figure>
      </div>
    </div>
  </header>
  <nav class="wrap chapters-nav" aria-label="Course halves and projects">
    ${halves.map((h,i) => `<a href="#${h.id}"><strong>Half ${i+1}</strong><span>${h.label}</span></a>
      <a href="/projects/#project-${i+1}"><strong>Project ${i+1}</strong><span>${h.project}</span></a>`).join("")}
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
      <p class="week-work">${link(page + "#notebook", `Gemini Notebook ${entry.id}`)} · ${link(page + "#reading", "Reading")}</p>
      ${entry.id === "06" ? link("/projects/#project-1", "Project 1 due February 21", "milestone") : ""}
      ${entry.id === "02" ? "<p>January 18 · MLK holiday</p>" : ""}
    </div>
  </article>`;
}

const chapterImages = {
  product: {
    file: "cooler-product.jpg",
    alt: "Illustrative compact, wheeled, and soft-sided coolers on an outdoor gear workbench",
    caption: "One category, different customer jobs · Illustration",
  },
  promotion: {
    file: "cooler-promotion.jpg",
    alt: "Illustrative street poster showing a cooler on a fishing boat",
    caption: "Sell the cooler, or the day outside? · Classroom campaign concept",
  },
  place: {
    file: "cooler-place.jpg",
    alt: "Illustration of a retailer packing a hard cooler for delivery",
    caption: "From the retail shelf to the customer · Illustration",
  },
};

function chapterVisual(id) {
  const image = chapterImages[id];
  return `<figure class="chapter-photo">
    <div class="chapter-frame"><img src="/assets/${image.file}" alt="${escape(image.alt)}" width="1200" height="800" loading="lazy" decoding="async"></div>
    <figcaption>${escape(image.caption)}</figcaption>
  </figure>`;
}

function halfBlock(half, i) {
  const weeks = i === 0 ? schedule.slice(1, 8) : schedule.slice(8);
  return `<section class="chapter" id="${half.id}">
    <header class="chapter-open themed ${half.id}" id="${half.second}">
      <div class="chapter-copy">
        <p class="small-label">Half ${i+1} · Modules ${half.modules}</p>
        <h3>${escape(half.label)}</h3>
        <p class="chapter-question">${link(projects[i].href, projects[i].title)}</p>
        <p class="case-detail">${half.exam} · ${half.window}</p>
      </div>
      ${chapterVisual(half.id)}
    </header>
    ${weeks.map(w => w.kind === "module" ? moduleRow(w) : eventRow(w)).join("")}
  </section>`;
}

const home = `${hero()}
<section class="schedule" id="schedule" aria-labelledby="schedule-title">
  <div class="wrap">
    ${sectionHeading("Semester schedule", overview, "schedule-title")}
    ${eventRow(schedule[0])}
    ${halves.map(halfBlock).join("")}
  </div>
</section>`;

function pageIntro(eyebrow, title, summary, extra = "") {
  return `<header class="page-intro themed" data-cc-theme="diploma"><div class="wrap">
    <p class="eyebrow">${escape(eyebrow)}</p><h1>${escape(title)}</h1><p class="page-lead">${escape(summary)}</p>${extra}
  </div></header>`;
}

const coolerCasesPage = `${pageIntro("Our running case / Product, Price, Promotion, Place", "The cooler wars", "YETI is our starting point. RTIC, Kanga, and coated-foam coolers let us ask what creates value, what can be copied, and how a product reaches its buyer.", `<p class="page-return">${link("/#schedule", "← Back to the schedule")}</p>`)}
<div class="wrap content-grid">
  <aside class="contents" aria-label="Cooler cases">
    <p class="small-label">Four questions</p>
    ${coolerCases.map(item => link(`#${item.id}`, item.question)).join("")}
  </aside>
  <div class="main-column">
    ${coolerCases.map(item => `<section class="guide-section" id="${item.id}" aria-labelledby="${item.id}-title">
      <p class="small-label">${escape(item.theme)}</p>
      <h2 id="${item.id}-title">${escape(item.title)}</h2>
      <p><strong>${escape(item.question)}</strong></p>
      ${item.facts.map(fact => `<p>${escape(fact.text)} ${fact.sources.map(id => { const source = item.sources.find(source => source.id === id); return link(source.url, source.label); }).join(" · ")}</p>`).join("")}
      <h3>The marketing question</h3><p>${escape(item.analysis)}</p>

      <h3>Check before claiming</h3><p>${escape(item.evidenceLimit)}</p>
      <nav class="resources" aria-label="Related modules for ${escape(item.title)}">${item.modules.map(id => link(`/modules/${id}/#cooler-cases`, `Module ${id}`, "resource")).join("")}</nav>
    </section>`).join("")}
  </div>
</div>`;

function moduleCases(entry) {
  const cases = coolerCases.filter(item => item.modules.includes(entry.id));
  if (!cases.length) return "";
  return `<section class="guide-section" id="cooler-cases" aria-labelledby="cooler-cases-title">
    <h2 id="cooler-cases-title">Inside the cooler wars</h2>
    <p>Use these case notes to connect the module to real companies. Open each case for its evidence.</p>
    ${cases.map(item => `<h3>${link(`/cooler-wars/#${item.id}`, item.title)}</h3><p>${escape(item.question)}</p>`).join("")}
  </section>`;
}

function modulePage(m) {
  return `${pageIntro(`Module ${m.id} / ${range(m.start, m.end)}`, m.title, halves[Number(m.id > "06")].label)}
  <div class="wrap guide-content">
    <section id="notebook"><h2>Gemini Notebook ${m.id}</h2>
      ${link(course.canvas, "Course in Canvas ↗", "text-link")}</section>
    <section id="reading"><h2>Selected readings</h2>
      <p><strong>${link(course.textbook, "OpenStax")}</strong> · ${escape(m.openstax)}</p>
      <p><strong>FlatWorld (v5 / v6)</strong> · ${escape(m.flatworld)}</p>
    </section>
    ${moduleCases(m)}
    ${link("/#" + weekAnchor(m), "← Back to the schedule", "text-link")}
  </div>`;
}

function guide(title, summary, items) {
  return pageIntro(course.term, title, summary) + `<div class="wrap guide-content">
    ${items.map(item => `<section id="${item.id}"><h2>${escape(item.title)}</h2><p>${escape(item.body[0])}</p></section>`).join("")}
    ${link("/#schedule", "← Back to the schedule", "text-link")}
  </div>`;
}

const gradingPage = pageIntro(course.term, "Grading", "Each of the five components counts for 20% of your course grade.") +
  `<div class="wrap guide-content"><section id="grades">
    <table class="grades"><thead><tr><th scope="col">Component</th><th scope="col">Weight</th></tr></thead>
    <tbody>${components.map(name => `<tr><th scope="row">${escape(name)}</th><td>20%</td></tr>`).join("")}</tbody>
    <tfoot><tr><th scope="row">Total</th><td>100%</td></tr></tfoot></table>
    <p>Both exams and the optional Exam 1 do-over take place on Viva.</p>
    ${link("/policies/#exams", "Exam dates and coverage →", "text-link")}
  </section></div>`;

const projectsPage = guide("Projects", "One project per half.", projects);
const policiesPage = guide("Exams and contact", overview, knowledge.filter(k => ["exams", "accessibility"].includes(k.id)));
const orientation = guide("Orientation and AI tools", overview, projects);

const askPage = `${pageIntro("MKT 3010 / Course help", "Ask AI Prof.G", "This automated assistant searches the course guide and links to its sources. It cannot see your grades or approve exceptions.")}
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
    <noscript><p>Browse the ${link("/policies/", "exam schedule")} and ${link("/#schedule", "schedule")} for answers.</p></noscript>
  </section>
  <aside class="ask-side"><h2>Course sources</h2>
    ${link("/#schedule", "Semester schedule")}${link("/projects/", "Project dates")}${link("/policies/", "Exams and contact")}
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
  writePage("grading/index.html", layout("Grading", gradingPage, "grading")),
  writePage("projects/index.html", layout("Projects", projectsPage, "projects")),
  writePage("assignments/index.html", layout("Projects", projectsPage, "projects")),
  writePage("policies/index.html", layout("Exams and contact", policiesPage, "policies")),
  writePage("ask/index.html", layout("Ask AI Prof.G", askPage, "ask")),
  writePage("orientation/index.html", layout("Orientation", orientation)),
  writePage("cooler-wars/index.html", layout("The cooler wars", coolerCasesPage)),
  writePage("404.html", layout("Page not found", `<div class="wrap guide-content"><h1>Page not found</h1><p>${link("/#schedule", "Return to the schedule")}</p></div>`)),
  writePage("assets/course-sources.json", JSON.stringify(knowledge)),
  ...modules.map(entry => writePage(join("modules", entry.id, "index.html").replaceAll("\\", "/"), layout(entry.title, modulePage(entry)))),
]);
console.log(`Built ${modules.length} module pages and ${schedule.length} calendar rows.`);
