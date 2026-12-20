import { findAnswer } from "./retrieve.mjs";

const rows = [...document.querySelectorAll("#schedule [data-start][data-end]")];
if (rows.length) {
  const today = new Intl.DateTimeFormat("sv-SE", { timeZone: "America/New_York" }).format(new Date());
  const current = rows.find(row => row.dataset.start <= today && today <= row.dataset.end);
  if (current) {
    current.dataset.current = "";
    const flag = current.querySelector(".current-label");
    flag.hidden = false;
    flag.textContent = "This week";
    const jump = document.querySelector(".hero-week");
    jump.href = `#${current.id}`;
    jump.textContent = "Jump to this week";
  }
}

const deck = document.querySelector(".deck");
if (deck) {
  const toggle = document.querySelector(".deck-toggle");
  const slides = [...deck.querySelectorAll("[data-slide]")];
  let presenting = false;
  toggle.hidden = false;

  function show(index, focus = true) {
    const chosen = slides[index];
    slides.forEach(slide => { slide.hidden = slide !== chosen; });
    if (focus) {
      chosen.querySelector("h3").focus({ preventScroll: true });
      chosen.scrollIntoView({ block: "start" });
    }
  }

  function stop() {
    presenting = false;
    toggle.textContent = "Enter presentation mode";
    slides.forEach(slide => { slide.hidden = false; });
  }

  toggle.addEventListener("click", () => {
    if (presenting) return stop();
    presenting = true;
    toggle.textContent = "Exit presentation mode";
    show(Math.max(0, slides.findIndex(slide => "#" + slide.id === location.hash)));
  });
  function moveTo(index) {
    if (!slides[index]) return;
    history.pushState(null, "", `#${slides[index].id}`);
    show(index);
  }
  deck.addEventListener("click", event => {
    if (!presenting || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const jump = event.target.closest(".slide-jump");
    if (jump) {
      event.preventDefault();
      moveTo(slides.findIndex(slide => "#" + slide.id === jump.hash));
    } else if (event.target.closest(".slide-close")) {
      stop();
    }
  });
  deck.addEventListener("keydown", event => {
    if (!presenting) return;
    if (event.key === "Escape") {
      stop();
      toggle.focus();
    } else if (event.target.matches("h3") && (event.key === "ArrowLeft" || event.key === "ArrowRight")) {
      const next = slides.findIndex(slide => !slide.hidden) + (event.key === "ArrowRight" ? 1 : -1);
      if (slides[next]) {
        event.preventDefault();
        moveTo(next);
      }
    }
  });
  window.addEventListener("popstate", () => {
    if (!presenting) return;
    const index = slides.findIndex(slide => "#" + slide.id === location.hash);
    if (index < 0) stop();
    else show(index, false);
  });
}

async function localExplanation(question, match) {
  const model = globalThis.LanguageModel;
  const source = match.sources[0];
  if (!model || source?.kind !== "topic") return null;
  let session;
  try {
    if (await model.availability() !== "available") return null;
    const signal = AbortSignal.timeout(8000);
    session = await model.create({
      signal,
      initialPrompts: [{
        role: "system",
        content: "You are a marketing study helper. Explain using only the study notes in the supplied data. Write at most three sentences. You may add one clearly hypothetical example. If the notes are insufficient, say so. Leave policies and grades to the syllabus.",
      }],
    });
    return (await session.prompt(JSON.stringify({ question, notes: match.message }), { signal })).trim().slice(0, 1600) || null;
  } catch {
    return null;
  } finally {
    session?.destroy();
  }
}

const form = document.querySelector("#chat-form");
if (form) {
  const input = form.elements.question;
  const submit = form.querySelector("button");
  const status = document.querySelector("#chat-status");
  const log = document.querySelector("#chat-transcript");
  const prompts = document.querySelector(".prompt-list");
  let knowledgeRequest;
  form.hidden = false;
  prompts.hidden = false;
  prompts.querySelectorAll(".suggestion").forEach(button => {
    button.addEventListener("click", () => { input.value = button.textContent.trim(); input.focus(); });
  });

  function addMessage(text, type, sources = [], mode = "") {
    const item = document.createElement("div");
    item.className = `message ${type}`;
    const heading = document.createElement("strong");
    heading.textContent = type === "question" ? "You" : mode;
    item.append(heading);
    for (const paragraph of text.split("\n\n")) {
      const line = document.createElement("p");
      line.textContent = paragraph;
      item.append(line);
    }
    if (sources.length) {
      const citations = document.createElement("p");
      citations.className = "citations";
      for (const source of sources) {
        const citation = document.createElement("a");
        citation.href = source.href;
        citation.textContent = `Source · ${source.title}`;
        citations.append(citation);
      }
      item.append(citations);
    }
    log.append(item);
  }

  async function answer(question) {
    knowledgeRequest ??= fetch("/assets/course-sources.json").then(result => {
      if (!result.ok) throw new Error("Course sources unavailable");
      return result.json();
    }).catch(error => { knowledgeRequest = null; throw error; });
    const match = findAnswer(question, await knowledgeRequest);
    const explanation = await localExplanation(question, match);
    return { ...match, message: explanation ?? match.message, mode: explanation ? "On-device AI explanation" : "Course material match" };
  }

  form.addEventListener("submit", async event => {
    event.preventDefault();
    const question = input.value.trim();
    if (submit.disabled || question.length < 2) return;
    submit.disabled = true;
    status.textContent = "Checking course sources…";
    addMessage(question, "question");
    input.value = "";
    try {
      const result = await answer(question);
      addMessage(result.message, "answer", result.sources, result.mode);
      status.textContent = "";
    } catch {
      input.value = question;
      status.textContent = "Course sources are temporarily unavailable. Try again.";
    } finally {
      submit.disabled = false;
      input.focus();
    }
  });
}
