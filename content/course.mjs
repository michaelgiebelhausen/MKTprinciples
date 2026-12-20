export const course = {
  siteName: "MKTprinciples",
  term: "Spring 2027",
  number: "MKT 3010",
  section: "008",
  crn: "15602",
  instructor: "Michael Giebelhausen",
  status: "Draft",
  asOf: "December 16, 2026",
  canvas: "https://clemson.instructure.com/courses/311119",
  canvasInbox: "https://clemson.instructure.com/conversations",
  email: "mailto:mgiebel@clemson.edu",
  textbook: "https://openstax.org/details/books/principles-marketing",
  calendar: "https://www.clemson.edu/registrar/academic-resources/calendar.html?semester=spring&year=2027",
  caseStudy: "https://www.citrusbunny.com/",
  weeklyTime: "11:59 p.m. Eastern",
};

export const chapters = [
  { id: "product", label: "Product", question: "What should we sell, and to whom?", case: "A host is still peeling fruit when friends arrive. What problem would a sampler, a new mix, or a guided selector actually solve?", action: "Find the customer’s job", modules: "01–05" },
  { id: "price", label: "Price", question: "Will the economics work?", case: "Raise the price of a citrus bundle. Fewer people buy it. Under what conditions does the change still pay off?", action: "Test the economics", modules: "06" },
  { id: "promotion", label: "Promotion", question: "Why should anyone pay attention?", case: "Make one promise about the citrus mix. Carry it from the ad to the landing page and check that the offer delivers.", action: "Earn the click", modules: "07–09" },
  { id: "place", label: "Place", question: "Can we deliver what we promised?", case: "Follow the order from the product page through checkout. Repair the experience when the shopping helper recommends the wrong mix.", action: "Deliver the promise", modules: "10–12" },
];

const module = (id, chapter, start, end, close, title, question, work, reading, slides) =>
  ({ id, chapter, start, end, due: end, close, title, question, work, reading, slides, kind: "module" });

const event = (id, chapter, start, end, title, kind, work) => ({ id, chapter, start, end, title, kind, work });

export const schedule = [
  event("orientation", null, "2027-01-06", "2027-01-10", "Orientation", "Start here",
    "Meet the Citrus Bunny case and preview the two projects. Practice saving a NotebookLM exchange, submitting a quiz, and uploading a private recording. This practice is ungraded."),
  module("01", "product", "2027-01-11", "2027-01-17", "2027-01-20", "Marketing, strategy and customer value",
    "When does a library compete with a coffee shop?",
    "Choose a business idea. Start your AI workspace and record your first guess about the buyer in a context file.",
    "Chapters 1–2", [
      ["Start with the job", "A customer chooses an option to get something done. A library and coffee shop can compete for a quiet place to work. They are less interchangeable when the customer wants caffeine."],
      ["Make four connected choices", "Product is the offer, price is what the buyer gives up, promotion is how the buyer hears about it, and place is how they get it. A change to one decision can undermine the other three."],
      ["Choose an objective before a tactic", "A plan to gain first-time buyers calls for a different measure than a plan to increase reorders. Write one objective and explain what you would measure before you ask AI for an idea."],
    ]),
  event("mlk-holiday", "product", "2027-01-18", "2027-01-18", "Martin Luther King Jr. holiday", "University holiday",
    "Module 02 begins Tuesday, January 19."),
  module("02", "product", "2027-01-19", "2027-01-24", "2027-01-27", "Consumer behavior, segmentation, targeting and positioning",
    "Who chooses a citrus mix for a gathering, and who chooses it for a hospitality business?",
    "Compare two buyers and their alternatives. Pick a target, then ask AI to identify assumptions you would need to verify.",
    "Chapters 3–5 and selected sections of 7–8", [
      ["Buying roles can split", "At a hotel, a manager may approve the product, staff may use it, and a guest may experience it. The person paying and the person choosing can care about different benefits."],
      ["Segment by the benefit sought", "A host wants less prep before guests arrive. A caterer may want predictable portions. Compare the customer’s situation and goal before you reach for demographics."],
      ["Position against a real alternative", "Name the target and its next-best option. State the difference the target should remember and check which assumptions would change in a second market."],
    ]),
  module("03", "product", "2027-01-25", "2027-01-31", "2027-02-03", "Marketing research I · Qualitative",
    "What did the buyer actually do last time?",
    "Reconstruct a purchase and compare two buying experiences. Check AI-coded themes against the original words.",
    "Chapter 6", [
      ["Reconstruct a real incident", "Ask someone to walk you through their last relevant purchase or failed purchase. Go in order and probe what happened next. A concrete incident offers evidence about behavior."],
      ["Probe for detail and ladder to meaning", "A probe clarifies what a person did. Laddering asks why that detail mattered. Leave room for the customer’s own answer before suggesting a motive."],
      ["Trace each theme to its evidence", "Group similar observations into themes. Keep source IDs and include the observation that goes against your recommendation. Generated personas can suggest what to test."],
    ]),
  module("04", "product", "2027-02-01", "2027-02-07", "2027-02-10", "Marketing research II · Quantitative",
    "Does the survey support the proposed segment? Who did it leave out?",
    "Use AI to summarize a small table. Check a denominator and a chart, revise one claim, and test a reusable claim-checking skill.",
    "Chapter 6", [
      ["Start with a construct and a decision", "Turn a broad idea such as convenience into a measure with a specific question. Decide whose answers can inform the decision before you collect them."],
      ["Check the denominator", "In a simulated table, 18 of 30 occasional hosts prefer no-peel, compared with 24 of 60 frequent hosts. The first group has the higher rate, even though fewer people selected it."],
      ["Say what the sample can support", "A survey of returning customers tells you about people who already chose to return. Check who is missing, and check both axes before repeating a visual claim."],
    ]),
  module("05", "product", "2027-02-08", "2027-02-14", "2027-02-17", "Product innovation workshop",
    "Would a sampler, a new mix, or a guided selector help most?",
    "Sketch independently, generate alternatives, compare two prototypes and choose one. Draft your marketing plan and Business Model Canvas.",
    "Chapters 9–10", [
      ["Separate the product from the benefit", "A sampler is a product. Helping someone avoid an expensive commitment is the benefit. Packaging, guidance, and support can augment what the buyer receives."],
      ["Frame the friction", "Turn an observed problem into a how-might-we question. Sketch before using AI, then compare genuinely different ways to solve the friction."],
      ["Choose what to learn next", "Select a prototype using customer value, feasibility, and the riskiest assumption. Explain what evidence would change your choice."],
    ]),
  module("06", "price", "2027-02-15", "2027-02-21", "2027-02-24", "Pricing, behavioral economics and business models",
    "Can losing sales increase contribution?",
    "Check an AI model of price, demand, costs and contribution. Defend a price and submit Project 1.",
    "Chapter 12", [
      ["Price has three reference points", "Costs shape what is sustainable. Alternatives shape the comparison buyers make. Customer value shapes what they are willing to pay."],
      ["Elasticity uses percentage changes", "Price elasticity of demand compares the percentage change in quantity demanded with the percentage change in price. An identical change in units can tell a different story at a different starting volume."],
      ["Compare contribution, then profit", "In a simulated example, 40 bundles at $30 and $12 variable cost each generate $720 in contribution. At $36 and 32 bundles, contribution becomes $768 even as revenue falls from $1,200 to $1,152."],
      ["Presentation affects the comparison", "An anchor can change what feels expensive. A loss frame can make a downside more salient. Hold the actual price and terms fixed when comparing frames."],
    ]),
  module("07", "promotion", "2027-02-22", "2027-02-28", "2027-03-03", "Branding and advertising psychology",
    "What makes an ad recognizable and its promise believable?",
    "Generate two ads for the same offer. Change the appeal while holding the product consistent.",
    "Chapters 9 and 14", [
      ["Give the buyer something to recognize", "Name, packaging, and repeated cues help someone identify an offer and remember what it promises. Show a consistent product across the alternatives."],
      ["Compare rational and emotional appeals", "One ad might promise a shorter prep time. Another might picture a host enjoying the party. Each appeal should fit the same buyer and a claim the product supports."],
      ["Test one change at a time", "Hold the product and framing constant, vary the advertising appeal, and name which response would tell you the new version worked."],
    ]),
  module("08", "promotion", "2027-03-01", "2027-03-07", "2027-03-10", "Integrated marketing communications",
    "What should stay consistent across an ad, a salesperson, and a public response?",
    "Build a short AI-assisted campaign around one promise. Check each claim against the context file.",
    "Chapters 13–15", [
      ["Start with an audience and objective", "Choose what you want someone to know, feel, or do. Match the message to the customer’s situation and pick a measure that serves the objective."],
      ["Let channels do different work", "An ad earns attention, a salesperson can ask a follow-up, and a public response can explain a failure. They can use different words and still make the same promise."],
      ["Check the promise against operations", "If one channel promises delivery tomorrow and fulfillment cannot do it, revise the claim. Trace the corrected line to the operational fact."],
    ]),
  event("studio", "promotion", "2027-03-08", "2027-03-14", "Optional storefront studio", "Ungraded",
    "Studio runs March 8–12. Use your campaign to storyboard a mobile landing page and check starter access. Module 08 closes Wednesday, March 10."),
  event("spring-break", "promotion", "2027-03-15", "2027-03-21", "Spring break", "No required work",
    "The university break runs March 15–19. There is no new required work or scheduled release over either adjoining weekend."),
  module("09", "promotion", "2027-03-22", "2027-03-28", "2027-03-31", "Digital marketing and persuasion",
    "After the click, can the buyer find what the ad promised?",
    "Write a specification for a landing page. Compare two ad and page pairs and test the stronger pair on a phone.",
    "Chapter 16", [
      ["Respond to the intent behind the click", "Someone searching for a quick hosting solution should land on that relevant offer. Put the price, product, and intended action where they can find them."],
      ["Carry the promise onto the first screen", "The image, headline, and button should make the next action understandable. Follow the ad on a phone and see whether its promised benefit survives the transition."],
      ["Name a meaningful measure", "Clicks measure arrival. Product selections, carts, and sales are different outcomes. Choose the outcome your design is meant to change."],
    ]),
  module("10", "place", "2027-03-29", "2027-04-04", "2027-04-07", "Distribution, retailing and e-commerce",
    "When does a marketplace earn its commission, and who fulfills the order?",
    "Build three offers, a cart and simulated checkout. Verify quantity, the total, and what the customer is promised.",
    "Chapters 17–18", [
      ["Compare routes to the customer", "A manufacturer can sell direct or use a retailer or marketplace. Compare the audience reached, control of the relationship, commissions, and the handling of returns."],
      ["Follow the responsibility", "Trace who presents the offer, collects the money, fulfills the order, and handles a return. Those responsibilities can sit with different organizations."],
      ["Test one real shopping path", "Add two items, calculate the total yourself, remove one, and finish a simulated checkout. Check what happens when an offer becomes unavailable."],
    ]),
  module("11", "place", "2027-04-05", "2027-04-11", "2027-04-14", "Services marketing and customer experience",
    "What if the shopping helper recommends the wrong mix to someone who wants to skip peeling?",
    "Map frontstage and backstage work. Test your helper for fit, poor fit and failure recovery. Begin the usability observation.",
    "Chapter 11 and selected sections of 19", [
      ["Services have capacity and variability", "An unsold hotel room tonight or an unused support appointment cannot be stored for later. Customers and staff can both shape the quality of the experience."],
      ["Find the point where the promise fails", "If a helper describes every mix as no-peel, trace the claim to the catalog and fix what the shopper sees. Add a recovery path when the catalog offers no fit."],
      ["Test the exception", "Compare a well-matched shopper, a poor fit and a request outside policy. Judge the recommendation against actual product facts and what the business can deliver."],
    ]),
  module("12", "place", "2027-04-12", "2027-04-18", "2027-04-21", "Service design, usability and experimentation",
    "What did someone struggle with, and what would prove the redesign helped?",
    "Observe the shopping task, change one thing and retest. Define an A/B test and submit Project 2 with its reflection.",
    "Revisit Chapters 6, 11 and 16", [
      ["Blueprint the customer’s path", "Map what the customer does and sees. Put what staff, tools, and systems do behind the scenes in a separate row. Mark where a promise might fail."],
      ["Observe before you explain", "Give someone a task and let them try it without coaching. Record the specific hesitation or error, change one thing, and repeat the task."],
      ["Define what would count as improvement", "One observed struggle is evidence of a usability problem. To estimate a lift, choose one outcome, vary one element, and plan how to assign people to variants."],
    ]),
  event("review", "place", "2027-04-19", "2027-04-25", "Review and equipment check", "Review week",
    "Review runs April 19–23. The final weekly activity closes April 21. Check your equipment using the ungraded practice. No MKT 3010 exams are planned April 22–23."),
  event("finals", null, "2027-04-26", "2027-04-30", "Final exams", "Exact slot pending",
    "Take the required Exam 2 on modules 07–12. The optional Exam 1 retake covers modules 01–06. The course’s exact slot, duration, and format will be confirmed in Canvas."),
];

export const modules = schedule.filter(entry => entry.kind === "module");
export const milestones = [
  { id: "project-1", title: "Project 1 · Marketing plan", dates: "Feb 21 due · Feb 24 proposed close", week: "06", href: "/projects/#project-1" },
  { id: "oral", title: "Exam 1 · Recorded oral", dates: "Feb 22–24 · Proposed window", week: "07", href: "/policies/#exams" },
  { id: "project-2", title: "Project 2 · AI storefront", dates: "Apr 18 due · Apr 21 proposed close", week: "12", href: "/projects/#project-2" },
];

export function weekAnchor(entry) {
  return `week-${entry.start}`;
}
