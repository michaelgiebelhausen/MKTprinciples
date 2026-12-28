export const course = {
  siteName: "MKTprinciples",
  term: "Spring 2027",
  number: "MKT 3010",
  section: "008",
  crn: "15602",
  instructor: "Michael Giebelhausen",
  status: "Published",
  asOf: "December 28, 2026",
  canvas: "https://clemson.instructure.com/courses/311119",
  canvasInbox: "https://clemson.instructure.com/conversations",
  email: "mailto:mgiebel@clemson.edu",
  textbook: "https://openstax.org/details/books/principles-marketing",
  calendar: "https://www.clemson.edu/registrar/academic-resources/calendar.html?semester=spring&year=2027",
  caseStudy: "https://www.yeti.com/coolers",
};

export const overview = "Each half covers two Ps in six modules. Each module has one Gemini Notebook. Each half has one project and one exam.";

export const halves = [
  { id: "product", second: "price", label: "Product & Price", modules: "01–06", project: "Marketing plan", due: "February 21", exam: "Exam 1", window: "February 22–28" },
  { id: "promotion", second: "place", label: "Promotion & Place", modules: "07–12", project: "Storefront", due: "during the final exam slot, April 26–30", exam: "Exam 2", window: "April 26–30" },
];

// Schedule_2027_Agreed.md, December 28. Week boundaries are not submission deadlines.
export const schedule = [
  {
    "start": "2027-01-06",
    "end": "2027-01-10",
    "id": "orientation",
    "kind": "Orientation",
    "title": "Orientation and AI tools",
    "work": "Product, Price, Promotion and Place"
  },
  {
    "start": "2027-01-11",
    "end": "2027-01-17",
    "id": "01",
    "kind": "module",
    "title": "Marketing, strategy, customer value",
    "openstax": "1: Marketing and Customer Value; 2: Strategic Planning in Marketing",
    "flatworld": "1 / 1: What Is Marketing?; 2 / 2: Strategic Planning"
  },
  {
    "start": "2027-01-18",
    "end": "2027-01-24",
    "id": "02",
    "kind": "module",
    "title": "Buyers, segmentation, targeting, and positioning",
    "openstax": "3: Consumer Markets and Purchasing Behavior; 4: Business Markets and Purchasing Behavior; 5: Market Segmentation, Targeting, and Positioning",
    "flatworld": "3 / 4: Consumer Behavior: How People Make Buying Decisions; 4 / 5: Business Buying Behavior; 5 / 6: Market Segmenting, Targeting, and Positioning"
  },
  {
    "start": "2027-01-25",
    "end": "2027-01-31",
    "id": "03",
    "kind": "module",
    "title": "Marketing research: qualitative and quantitative",
    "openstax": "6: Marketing Research and Market Intelligence",
    "flatworld": "10 / 3: Gathering and Using Information: Marketing Research and Market Intelligence"
  },
  {
    "start": "2027-02-01",
    "end": "2027-02-07",
    "id": "04",
    "kind": "module",
    "title": "Products, services, and innovation",
    "openstax": "9: Products: Consumer Offerings; 10: Maintaining a Competitive Edge with New Offerings; 11: Services: The Intangible Product",
    "flatworld": "6 / 7: Product and Service Decisions; 7 / 8: Developing and Managing Offerings"
  },
  {
    "start": "2027-02-08",
    "end": "2027-02-14",
    "id": "05",
    "kind": "module",
    "title": "Pricing and business models",
    "openstax": "12: Pricing Products and Services",
    "flatworld": "15 / 14: Price, the Only Revenue Generator; project support 16 / 15: The Marketing Plan"
  },
  {
    "start": "2027-02-15",
    "end": "2027-02-21",
    "id": "06",
    "kind": "module",
    "title": "Customer experience, satisfaction, and loyalty",
    "openstax": "Apply 1: Marketing and Customer Value and 11: Services: The Intangible Product",
    "flatworld": "14 / 13: Customer Satisfaction, Loyalty, and Empowerment"
  },
  {
    "start": "2027-02-22",
    "end": "2027-02-28",
    "id": "exam-1",
    "kind": "Exam 1",
    "title": "Exam 1 review and exam on Viva",
    "work": "Modules 01–06. Review early in the week. Exam timing to be confirmed."
  },
  {
    "start": "2027-03-01",
    "end": "2027-03-07",
    "id": "07",
    "kind": "module",
    "title": "Integrated marketing communications",
    "openstax": "13: Integrated Marketing Communications; 14: The Promotion Mix: Advertising and Public Relations; sales-promotion selections from 15: The Promotion Mix: Personal Selling and Sales Promotion",
    "flatworld": "11 / 10: Integrated Marketing Communications and Traditional Media Marketing"
  },
  {
    "start": "2027-03-08",
    "end": "2027-03-14",
    "id": "08",
    "kind": "module",
    "title": "Branding and advertising",
    "openstax": "Supplemental readings to select: positioning, distinctive brand elements, and advertising appeals",
    "flatworld": "No required chapter assigned; optional background remains available"
  },
  {
    "start": "2027-03-15",
    "end": "2027-03-21",
    "id": "break",
    "kind": "Break",
    "title": "Spring break",
    "work": "No required work."
  },
  {
    "start": "2027-03-22",
    "end": "2027-03-28",
    "id": "09",
    "kind": "module",
    "title": "Sales and personal selling",
    "openstax": "Personal-selling selections from 15: The Promotion Mix: Personal Selling and Sales Promotion",
    "flatworld": "13 / 12: Professional Selling"
  },
  {
    "start": "2027-03-29",
    "end": "2027-04-04",
    "id": "10",
    "kind": "module",
    "title": "Digital marketing",
    "openstax": "16: Direct, Online, Social Media, and Mobile Marketing",
    "flatworld": "12 / 11: Digital Marketing"
  },
  {
    "start": "2027-04-05",
    "end": "2027-04-11",
    "id": "11",
    "kind": "module",
    "title": "Distribution, retail, and e-commerce",
    "openstax": "17: Distribution: Delivering Customer Value; 18: Retailing and Wholesaling",
    "flatworld": "v5 8: How Marketing Channels Can Be Used to Create Value for Customers; v5 9: Using Supply Chains to Create Value for Customers; v6 9: The Value Chain: Creating Customer Value Through Supply Chain and Distribution Channels"
  },
  {
    "start": "2027-04-12",
    "end": "2027-04-18",
    "id": "12",
    "kind": "module",
    "title": "Sustainable marketing and usability testing",
    "openstax": "19: Sustainable Marketing: The New Paradigm; revisit 6: Marketing Research and Market Intelligence and 16: Direct, Online, Social Media, and Mobile Marketing",
    "flatworld": "Sustainability 2 / 2 (v5 partial); testing support research 10 / 3 and digital marketing 12 / 11"
  },
  {
    "start": "2027-04-19",
    "end": "2027-04-25",
    "id": "review",
    "kind": "Review",
    "title": "Exam 2 review",
    "work": "Modules 07–12"
  },
  {
    "start": "2027-04-26",
    "end": "2027-04-30",
    "id": "finals",
    "kind": "Finals",
    "title": "Exam 2 on Viva · Modules 07–12",
    "work": "Project 2 is due during the final exam slot. Optional Exam 1 do-over on Viva covers Modules 01–06. Exact timing to be confirmed."
  }
];

export const modules = schedule.filter(entry => entry.kind === "module");
export const weekAnchor = entry => "week-" + entry.start;
