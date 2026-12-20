const STOP = new Set("a am an and are as at be can could do does for from get go had has have how i if in is it its may me more my of on or our out should so than that the their them then there these they this to up use was we were what when where which who why will with would you your".split(" "));

function words(input) {
  return (input.toLowerCase().match(/[a-z0-9]+/g) ?? []).filter(word => !STOP.has(word));
}

export function findAnswer(question, sources) {
  const input = question.trim().toLowerCase();
  if (/\b(?:exam|quiz|test)\b.*\b(?:key|keys|answers|solve)\b|\b(?:key|answers|solve)\b.*\b(?:exam|quiz|test)\b/.test(input)) {
    return { message: "I can explain the course material and help you practice with a new example. Use the exam guide for scope and permitted tools.", sources: [sources.find(source => source.id === "exams")] };
  }
  if (/\b(?:my grade|my grades|my score|my accommodation|my extension|my absence|open it for me|reopen.*for me|give me an extension)\b/.test(input)) {
    return { message: "Check your individual deadlines and records in Canvas. For a private matter, message Prof. G through Canvas Inbox.", sources: [sources.find(source => source.id === "accessibility")] };
  }

  const query = new Set(words(input));
  const namedProject = input.match(/\bproject\s+(1|2|one|two)\b/)?.[1];
  const projectId = namedProject ? (/1|one/.test(namedProject) ? "project-1" : "project-2") : null;
  const module = input.match(/\bmodule\s+0?(1[0-2]|[1-9])\b/)?.[1]?.padStart(2, "0");
  const asksForNotebook = /\b(?:notebooklm|notebook)\b/.test(input);
  const notebookSubmission = asksForNotebook && !module && /\b(?:submit|submission|upload|save|format|receipt|evidence|points)\b/.test(input);
  const moduleId = module ? `${asksForNotebook ? "notebook" : "module"}-${module}` : null;
  const matches = sources.map(source => {
    const titles = new Set(words(source.title));
    const keywords = new Set(words(source.keywords));
    const body = new Set(words(source.body.join(" ")));
    let score = source.id === projectId || source.id === moduleId ? 20 : 0;
    // Course-wide questions about NotebookLM use the common policy when a topic is absent.
    if (asksForNotebook && !module && source.id === "weekly-work") score += 5;
    if ((!asksForNotebook || notebookSubmission) && source.id.startsWith("notebook-")) return { source, score: -1 };
    for (const word of query) score += (titles.has(word) ? 4 : 0) + (keywords.has(word) ? 3 : 0) + (body.has(word) ? 1 : 0);
    return { source, score };
  }).sort((a, b) => b.score - a.score);

  const match = matches[0];
  if (!match || match.score < 3) {
    return { message: "I couldn’t find a course source that answers that. Try naming the module, concept, project, or policy. Check Canvas or contact Prof. G for details specific to you.", sources: [] };
  }

  const { source } = match;
  const paragraphs = source.kind === "topic" ? [...source.body].sort((a, b) => relevance(b, query) - relevance(a, query)).slice(0, 2) : source.body;
  return { message: paragraphs.join("\n\n"), sources: [source] };
}

function relevance(paragraph, query) {
  return [...new Set(words(paragraph))].filter(word => query.has(word)).length;
}
