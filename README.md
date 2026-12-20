# MKTprinciples

A Cool_Clemson course guide for Spring 2027 Principles of Marketing (MKT 3010, section 008). The site is designed for a public Vercel URL. Canvas remains the destination for submissions, student records, individual dates, and the official syllabus.

## Local preview

```sh
npm run build
npm start
```

The preview serves the generated `dist/` folder on loopback at [127.0.0.1:4173](http://127.0.0.1:4173). Vercel uses the same dependency-free build and publishes `dist/`.

## Course content

- [Schedule and teaching notes](content/course.mjs) holds the 12 modules, calendar entries, case questions, due and close dates, milestones, and original HTML presentation text.
- [Assignment and policy copy](content/guides.mjs) follows the written assignment briefs for submissions and rubrics. The schedule and assessment drafts provide the dates and policies, with open decisions identified on the site.
- [Weekly NotebookLM assignments](content/weekly.mjs) supplies a topic-specific first question, a follow-up, Canvas submission instructions, and evidence criteria for every module.
- [Short lessons](content/clips.json) contains 75 clip titles from the recording checklist. Populate each clip's `url` and `transcript` with the approved links when available. The site currently shows these as recordings in preparation.
- Ask AI Prof.G searches the public course copy in the browser and links to its source. If Chrome already has its on-device language model available, the site can also generate a short, source-based explanation for a study topic. Course deadlines and policies use the written material. No question text is sent to a hosted model. [Chrome Prompt API](https://developer.chrome.com/docs/ai/prompt-api)

## Brand assets

The Clemson wordmark is the unmodified official web example. The active fallback stacks follow Clemson’s web typography guidance. For production, use the approved downloadable wordmark and a licensed font kit where available. [Level One artwork](https://www.clemson.edu/brand/logo/level-one.html) · [Type on the web](https://www.clemson.edu/brand/web/type.html)

The illustrated case opener uses [citrus-study.webp](site/assets/citrus-study.webp), made with built-in ImageGen from this prompt.

> Create a photorealistic 4:5 editorial still-life photograph for the hero of an academic Principles of Marketing course field guide. It visually asks what value a buyer gets from a home citrus cocktail mixer. On soft golden cream paper with a slight paper grain, arrange a large cross-section of a vivid blood orange and a lemon half, curled orange zest, and one modern unprinted matte ivory stand-up drink-mix pouch subtly behind the fruit, no label or marks on the pouch. Strong late afternoon sunlight and diagonal shadows, restrained studio styling, sharp fruit cells, tactile material, art-directed premium editorial photography. Composition sits centered in frame with enough bottom and top breathing room for a portrait crop. No lettering, no typography, no logos, no Clemson references, no people, no bottles, no cocktails. The scene should feel like a real simple product decision study, not advertising.


## Homepage photography

[Tillman Hall and Bowman Field](https://commons.wikimedia.org/wiki/File:TillmanHallBowmanCLM.jpg) is a photograph by Excel23, licensed under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). The [desktop](site/assets/clemson-bowman.webp) and [mobile](site/assets/clemson-bowman-small.webp) files were resized and encoded as WebP. The homepage crops them in its photo frame. Both versions retain the original photo's license.

The Product, Promotion, and Place images are illustrative scenes generated with built-in ImageGen. The homepage uses distinct image treatments at each chapter transition. Photos and case details stay present with reduced motion.

**Product** · [prototype-bench.webp](site/assets/prototype-bench.webp)

> Create a horizontal 3:2 high-end editorial documentary photograph for a modern Clemson marketing course field guide about PRODUCT INNOVATION. Overhead, slightly oblique view of a real prototyping workbench. Three materially different mock citrus cocktail-mix offerings in progress: a small cream paper sampler sleeve of individual sachets with orange blocks, a squat dark aubergine glass jar with a kraft lid, and a half-built folded orange paperboard travel carton. Fine pencil sketch lines and an unlettered customer-journey doodle on white index cards, one capped black pencil and a sliced mandarín. A maker's hands at the top right comparing a tiny orange swatch with the sampler. Hard afternoon sunshine from the left, tactile textured paper, deep plum shadows, editorial warm color, photographic real detail and restrained set styling. The cluster reads clearly across the middle and right half but is loosely framed with some surrounding table, suitable for both 3:2 and wide panoramic crops. Use real materials, believable folds and real hands. No words, numbers, trademarks, logo, campus, or watermarks. This is a documented design process with physical objects, not a clean render or ad.

**Promotion** · [street-campaign.webp](site/assets/street-campaign.webp)

> Create a horizontal 3:2 documentary photograph for the PROMOTION chapter of a premium marketing field guide. A striking real-world outdoor print campaign on a large freestanding street poster frame at a simple urban bus stop, seen at an angle from across a pedestrian path. The poster is the hero: saturated Clemson-like burnt orange ground with a sharply photographed blood-orange slice and a long peel spiral arranged as a bold single graphic, a small region of warm cream negative space, and rich violet cast shadow. The campaign poster itself contains zero lettering or logos. An out-of-focus passerby with no recognizable face moves through the far-left edge, adding a subtle sense of speed. Golden hour natural light, dusty warm sandstone architecture, tactile gravel and poster paper, large subject recognizable at a glance, premium realistic editorial photograph from a 35mm lens, rich warm colors with purposeful contrast. Frame the central poster fully so a responsive crop works. No words, text, Coca-Cola, sports teams, identifiable campus or university marks, watermarks, timestamps, gradients or neon. This should feel like marketing in the physical world, not a computer mockup.

**Place** · [packing-bench.webp](site/assets/packing-bench.webp)

> Create a horizontal 3:2 high-end editorial documentary photo showing PLACE and CUSTOMER EXPERIENCE for a marketing principles course case about citrus drink mix. A real packing bench inside a small artisanal fulfillment studio. Open kraft mailer with two unbranded warm white sachets and one saturated blood-orange sleeve inside, sheets of protective folded paper, a few packages staged for dispatch washed by hard afternoon side light. A real worker's hands just visible closing the box, photographed at bench level. Human-scale contemporary indie business, a subtle purple shadow, bright paper texture, rich natural detail, convincing perspective. Make the open box and hands legible toward center for various aspect ratios. No words, readable addresses, logos, stamps, smartphones, barcodes, people’s faces, or campus marks. The frame should quietly capture the physical handoff from an online store to a customer.
