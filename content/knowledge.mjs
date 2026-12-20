import { course, chapters, modules } from "./course.mjs";
import { assignments, policies } from "./guides.mjs";
import { weeklyPrompts, weeklyWorkflow } from "./weekly.mjs";

export const prompts = [
  "What happens if I submit weekly work late?",
  "Why might a price increase raise contribution?",
  "When is Project 2 due and what do I turn in?",
  "How does the optional Exam 1 retake work?",
  "How do I set up Respondus Monitor?",
];

const topicKeywords = {
  "01": "marketing mix four ps customer needs jobs to be done strategy competition objective",
  "02": "behavior segment target positioning buyer roles benefit demographics wholesale market decision",
  "03": "qualitative interview probing laddering themes coding service safari observation last purchase",
  "04": "quantitative survey denominator sampling target sample bias measure construct percentages",
  "05": "innovation prototype product augmentation workshop design sprint brainstorm",
  "06": "price pricing elasticity elastic inelastic contribution margin revenue profit costs demand anchor anchoring loss aversion",
  "07": "advertising brand appeal psychology image rational emotional gain loss ad",
  "08": "integrated marketing communications campaign promotion pr selling advertising public relations claim",
  "09": "digital landing page persuasion conversion click search intent ad mobile traffic",
  "10": "place distribution retail channel fulfillment marketplace logistics intermediary cart checkout",
  "11": "service variability intangibility perishability co production customer experience ai helper recovery",
  "12": "testing experiment experimentation usability blueprint frontstage backstage journey task",
};

const longDate = iso => new Intl.DateTimeFormat("en-US", { dateStyle: "long", timeZone: "UTC" }).format(new Date(iso));

export const knowledge = [
  ...policies.map(policy => ({
    id: policy.id, kind: "policy", title: policy.title, href: `/policies/#${policy.id}`, keywords: policy.keywords, body: policy.paragraphs,
  })),
  ...assignments.map(assignment => ({
    id: assignment.id, kind: "assignment", title: `${assignment.label} · ${assignment.title}`,
    href: `/projects/#${assignment.id}`, keywords: assignment.keywords,
    body: [
      `${assignment.summary} The proposed due date is ${longDate(assignment.due)} at ${course.weeklyTime}. The proposed close is ${longDate(assignment.close)} at the same time. Confirm dates in Canvas.`,
      assignment.handIn,
    ],
  })),
  {
    id: "calendar", kind: "policy", title: "Semester schedule", href: "/#schedule",
    keywords: "schedule calendar spring 2027 break holiday orientation studio term start dates campus semester",
    body: ["Orientation is January 6–10. The optional studio runs March 8–12. Spring break is March 15–19, with no scheduled releases or required work over the adjoining weekends. Review runs April 19–23 and the University finals window is April 26–30."],
  },
  ...modules.map(entry => ({
    id: `module-${entry.id}`, kind: "topic", title: `Module ${entry.id} · ${entry.title}`,
    href: `/modules/${entry.id}/#presentation`,
    keywords: `${topicKeywords[entry.id]} ${chapters.find(chapter => chapter.id === entry.chapter).label}`,
    body: entry.slides.map(([, explanation]) => explanation),
  })),
  ...modules.map(entry => ({
    id: `notebook-${entry.id}`, kind: "assignment", title: `Module ${entry.id} · NotebookLM assignment`,
    href: `/modules/${entry.id}/#notebooklm`,
    keywords: `notebooklm notebook prompt save assignment exchange ${entry.title}`,
    body: [...weeklyPrompts[entry.id], weeklyWorkflow[1], `Due ${longDate(entry.due)} and closes ${longDate(entry.close)} at ${course.weeklyTime}. Submit the evidence and complete the quiz in Canvas.`],
  })),
];
