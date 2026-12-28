import { halves, modules, overview } from "./course.mjs";

export const prompts = ["When is Project 2 due?", "What does Exam 1 cover?", "How many Gemini Notebooks are there?"];
const source = (id, title, href, text, keywords = "") => ({ id, title, href, body: [text], keywords });
export const projects = halves.map((half, i) => source(
  `project-${i+1}`, `Project ${i+1} · ${half.project}`, `/projects/#project-${i+1}`,
  `Project ${i+1} (${half.project}) is due ${half.due}.`
));
export const components = ["Gemini Notebooks (all 12 combined)", "Exam 1", "Project 1", "Exam 2", "Project 2"];
export const knowledge = [
  source("grades", "Grading", "/grading/#grades", components.map(name => name + " · 20%").join("\n"), "grading weights percent"),
  ...projects,
  source("weekly-work", "Course structure", "/#schedule", overview, "Gemini notebooks weekly"),
  source("exams", "Exams", "/policies/#exams",
    "Both exams and the optional Exam 1 do-over take place on Viva. " + halves.map(h => `${h.exam} covers Modules ${h.modules} (${h.window}).`).join(" ") +
    " The optional Exam 1 do-over during finals covers Modules 01–06. Exact times are pending.", "retake finals"),
  source("accessibility", "Private questions", "/policies/#accessibility", "Message Prof. G through Canvas Inbox."),
  ...modules.map(m => source(`module-${m.id}`, `Module ${m.id} · ${m.title}`, `/modules/${m.id}/#notebook`,
    `Module ${m.id} covers ${m.title} and includes Gemini Notebook ${m.id}.`)),
];
