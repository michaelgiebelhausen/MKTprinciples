const STOP = new Set("a am an and are as at be can could do does for from get go had has have how i if in is it its may me more my of on or our out should so than that the their them then there these they this to up use was we were what when where which who why will with would you your".split(" "));

function words(input) {
  return (input.toLowerCase().match(/[a-z0-9]+/g) ?? []).filter(word => !STOP.has(word));
}

export function findAnswer(question, sources) {
  const input = question.trim().toLowerCase();
  if (/\b(?:exam|quiz|test)\b.*\b(?:key|keys|answers|solve)\b|\b(?:key|answers|solve)\b.*\b(?:exam|quiz|test)\b/.test(input)) {
    return { message: "I can explain the course material and help you practice with a new example. See the exam schedule for coverage.", sources: [sources.find(source => source.id === "exams")] };
  }
  const gradeRules = /\b(?:calculat\w*|weighted|weighting|weights|rounding|grade scale|course grade|grade breakdown)\b/.test(input);
  if (/\b(?:my accommodation|my extension|my absence|open it for me|reopen.*for me|(?:give me|get|have|request) an extension)\b/.test(input) ||
      (!gradeRules && /\b(?:my grade|my grades|my score)\b/.test(input))) {
    return { message: "Check your individual deadlines and records in Canvas. For a private matter, message Prof. G through Canvas Inbox.", sources: [sources.find(source => source.id === "accessibility")] };
  }

  const query = new Set(words(input));
  const namedProject = input.match(/\bproject\s+(1|2|one|two)\b/)?.[1];
  const projectId = namedProject ? (/1|one/.test(namedProject) ? "project-1" : "project-2") : null;
  const module = input.match(/\bmodule\s+0?(1[0-2]|[1-9])\b/)?.[1]?.padStart(2, "0");
  const preferred = /\b(grading|weight|worth|weighted|percent|percentage|grade breakdown|course grade)\b/.test(input) ? "grades" :
    /\bviva\b/.test(input) ? "exams" : projectId ?? (module ? `module-${module}` :
    /\b(exams?|retake|finals?|do-over)\b/.test(input) ? "exams" :
    /\b(notebooks?|gemini|weekly)\b/.test(input) ? "weekly-work" : null);
  const matches = sources.map(source => {
    const titles = new Set(words(source.title));
    const keywords = new Set(words(source.keywords));
    const body = new Set(words(source.body.join(" ")));
    let score = source.id === preferred ? 20 : 0;
    for (const word of query) score += (titles.has(word) ? 4 : 0) + (keywords.has(word) ? 3 : 0) + (body.has(word) ? 1 : 0);
    return { source, score };
  }).sort((a, b) => b.score - a.score);

  const match = matches[0];
  if (!match || match.score < 3) {
    return { message: "I couldn’t find a course source that answers that. Try naming the module, concept, project, or policy. Check Canvas or contact Prof. G for details specific to you.", sources: [] };
  }

  const { source } = match;
  return { message: source.body.join(" "), sources: [source] };
}
