import { readFile } from "node:fs/promises";
import { test } from "node:test";
import assert from "node:assert/strict";
import { modules, schedule, weekAnchor } from "../content/course.mjs";
import { knowledge } from "../content/knowledge.mjs";
import { findAnswer } from "../src/retrieve.mjs";

test("two halves with six notebooks each and no additional activities", async () => {
  assert.equal(schedule.length, 17);
  assert.equal(modules.length, 12);
  const html = await readFile(new URL("../dist/index.html", import.meta.url), "utf8");
  const [,first,second] = html.split(/<section class="chapter" id="(?:product|promotion)">/);
  for (const half of [first,second]) assert.equal(half.match(/Gemini Notebook \d+/g).length, 6);
  assert.match(first, /Project 1 due February 21/);
  assert.match(second, /Project 2 is due during the final exam slot/);
  assert.match(findAnswer("When is Project 2 due?", knowledge).message, /April 26–30/);
  assert.match(findAnswer("my grade", knowledge).message, /Canvas Inbox/);
});

test("generated internal routes and anchors point to published files", async () => {
  const paths = ["/", "/grading/", "/projects/", "/assignments/", "/policies/", "/orientation/", "/ask/", "/cooler-wars/", ...modules.map(module => `/modules/${module.id}/`)];
  const pages = new Map(await Promise.all(paths.map(async path =>
    [path, await readFile(new URL(`../dist${path}index.html`, import.meta.url), "utf8")])));
  assert.equal(pages.get("/grading/").match(/<td>20%<\/td>/g).length, 5);
  assert.match(pages.get("/policies/"), /Viva/);
  assert.match(findAnswer("How much is Exam 1 worth?", knowledge).message, /Exam 1 · 20%/);
  for (const [path, html] of pages) {
    assert.equal((html.match(/<h1\b/g) ?? []).length, 1, path);
    assert.doesNotMatch(html, /quiz|saved replies|respondus|notebooklm|rubric|citrus|bunny|no-peel|peeling|sachets?|pouch/i, path);
    for (const [, src] of html.matchAll(/<img\b[^>]*\bsrc="([^"]+)"/g)) {
      if (src.startsWith("/assets/")) await readFile(new URL(`../dist${src}`, import.meta.url));
    }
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
    assert(modulePage.includes(`Gemini Notebook ${entry.id}`));
  }
  assert.match(pages.get("/projects/"), /id="project-1"[\s\S]*id="project-2"/);
  for (const source of knowledge) {
    const [path, id] = source.href.split("#");
    assert(pages.get(path)?.includes(`id="${id}"`), `Missing assistant citation for ${source.id}`);
  }
});
