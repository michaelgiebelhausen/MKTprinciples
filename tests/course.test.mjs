import { readFile } from "node:fs/promises";
import { test } from "node:test";
import assert from "node:assert/strict";
import { modules, schedule, weekAnchor } from "../content/course.mjs";
import { assignments } from "../content/guides.mjs";
import { weeklyPrompts } from "../content/weekly.mjs";
import { knowledge } from "../content/knowledge.mjs";
import { findAnswer } from "../src/retrieve.mjs";
import clips from "../content/clips.json" with { type: "json" };

test("each instructional week has the right boundaries and each teaching clip has a unique ID", () => {
  assert.equal(schedule.length, 18);
  assert.equal(modules.length, 12);
  assert.equal(new Set(schedule.map(weekAnchor)).size, schedule.length);
  assert.equal(schedule[0].start, "2027-01-06");
  assert.equal(schedule.at(-1).end, "2027-04-30");
  assert.equal(Object.values(clips).flat().length, 75);
  assert.equal(new Set(Object.values(clips).flat().map(clip => clip.id)).size, 75);
  for (const entry of modules) {
    const due = new Date(entry.due + "T00:00:00Z");
    const close = new Date(entry.close + "T00:00:00Z");
    assert.equal(due.getUTCDay(), 0, entry.id + " due Sunday");
    assert.equal((close - due) / 86_400_000, 3, entry.id + " closes Wednesday");
    assert.equal(clips[entry.id].length, 6);
    assert.equal(weeklyPrompts[entry.id].length, 2);
  }
  for (const item of assignments) assert.equal(item.rubric.reduce((sum, row) => sum + row[2], 0), 100);
});

test("Ask AI Prof.G cites the relevant public source and defers private or unknown questions", () => {
  const sourceFor = question => findAnswer(question, knowledge).sources[0]?.id;
  assert.equal(sourceFor("What happens if I submit weekly work late?"), "weekly-work");
  assert.equal(sourceFor("Why might a price increase raise contribution?"), "module-06");
  assert.equal(sourceFor("When is Project 2 due and what do I turn in?"), "project-2");
  assert.equal(sourceFor("How does the optional Exam 1 retake work?"), "exams");
  assert.equal(sourceFor("How do I set up Respondus Monitor?"), "respondus");
  assert.equal(sourceFor("What is the Module 6 NotebookLM assignment?"), "notebook-06");
  assert.equal(sourceFor("How do I submit the NotebookLM assignment?"), "weekly-work");
  assert.equal(sourceFor("What is my grade?"), "accessibility");
  assert.equal(sourceFor("Give me answers to the exam"), "exams");
  assert.equal(sourceFor("Where is the planet Neptune?"), undefined);
});

test("generated internal routes and anchors point to published files", async () => {
  const paths = ["/", "/projects/", "/assignments/", "/policies/", "/orientation/", "/ask/", ...modules.map(module => `/modules/${module.id}/`)];
  const pages = new Map(await Promise.all(paths.map(async path =>
    [path, await readFile(new URL(`../dist${path}index.html`, import.meta.url), "utf8")])));
  for (const [path, html] of pages) {
    assert.equal((html.match(/<h1\b/g) ?? []).length, 1, path);
    for (const [, href] of html.matchAll(/href="([^"]+)"/g)) {
      if (!href.startsWith("/") && !href.startsWith("#")) continue;
      const [target, id] = href.split("#");
      if (target.startsWith("/assets/")) {
        await readFile(new URL(`../dist${target}`, import.meta.url));
        continue;
      }
      const destination = pages.get(target || path);
      assert(destination, `Missing route for ${href} from ${path}`);
      if (id) assert(destination.includes(`id="${id}"`), `Missing anchor for ${href} from ${path}`);
    }
  }
  for (const entry of modules) {
    const modulePage = pages.get(`/modules/${entry.id}/`);
    assert.match(modulePage, /id="notebooklm"/);
    assert(modulePage.includes(weeklyPrompts[entry.id][0]));
  }
  const homepage = pages.get("/");
  assert.match(homepage, /id="price"[\s\S]*id="exam-1"[\s\S]*Recorded oral exam · Modules 01–06[\s\S]*id="promotion"/);
  assert.match(homepage, /id="place"[\s\S]*id="week-2027-04-26"[\s\S]*Required · Exam 2[\s\S]*Optional · Exam 1 makeup or retake/);
  assert.match(pages.get("/policies/"), /id="respondus"/);
  assert.match(pages.get("/projects/"), /id="project-1"[\s\S]*id="project-2"/);
  for (const source of knowledge) {
    const [path, id] = source.href.split("#");
    assert(pages.get(path)?.includes(`id="${id}"`), `Missing assistant citation for ${source.id}`);
  }
});
