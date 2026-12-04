// All portfolio text lives here. Source: comskil-eportfolio-content.md (copied as is, TODO lines left out).
// To rewrite a text, edit it here only: the layout reads everything from this file.

export type PeriodId = "weeks-1-4" | "weeks-5-8" | "weeks-9-11";

// The site is told as chapters, one per period. Each work says which chapter it belongs to;
// a lesson's chapter comes from its weeks label (see lessonPeriod), so the two can never disagree.
export const periods: { id: PeriodId; label: string; lastWeek: number }[] = [
  { id: "weeks-1-4", label: "Weeks 1–4", lastWeek: 4 },
  { id: "weeks-5-8", label: "Weeks 5–8", lastWeek: 8 },
  { id: "weeks-9-11", label: "Weeks 9–11", lastWeek: 11 },
];

export type Lesson = {
  weeks: string; // "Week 7 to 9": the lesson goes in the chapter holding its last week
  title: string;
  ideas: string[];
  business?: string;
};

export type Media =
  | { kind: "youtube"; id: string }
  | { kind: "file"; href: string; label: string } // path under public/, shown as "File coming soon" until it exists
  | { kind: "images"; prefix: string; alt: string }; // every public/assets/<prefix>* image, sorted by name

export type Work = {
  id: string;
  period: PeriodId;
  title: string;
  type: "Individual" | "Group";
  group?: string;
  date?: string; // ISO yyyy-mm-dd
  note?: string;
  grade?: string; // e.g. "100/100", shown as a badge when set
  feedback?: string; // what the teacher said and how I used it, shown under the reflection when set
  contribution: string;
  media: Media[];
};

// beforeWork / afterWork: id of the work that proves the point (linked from the Progress section).
export type ProgressRow = { area: string; before: string; after: string; beforeWork?: string; afterWork?: string };

export const about =
  "Hi, I'm Raph. I'm a French Filipino exchange student from Epitech Paris, studying at DLSU Manila for my fourth year. I'm a full stack developer, and I also work as lead developer for a retirement consulting firm in Paris. COMSKIL taught me that good work is not enough. You also need to explain it clearly, to the right people, in the right way. This portfolio shows my journey this term.";

export const lessons: Lesson[] = [
  {
    weeks: "Week 1 to 2",
    title: "The 8 C's of Effective Communication",
    ideas: [
      "Clarity, Completeness, Conciseness, Concreteness, Consideration, Correctness, Courtesy, Coherence.",
      "Clarity means one possible meaning. Conciseness means fewer words. They are not the same thing.",
      "A spell checker does not catch wrong words, so always proofread.",
    ],
    business: "when I write to a client or to my CEO, a short and complete message saves a meeting.",
  },
  {
    weeks: "Week 1 to 2",
    title: "Grice's Maxims",
    ideas: [
      "Quantity (say enough, not too much), Quality (say only what is true), Relevance (stay on topic), Manner (be clear and in order).",
      'Breaking a maxim on purpose ("flouting") sends a hidden message.',
    ],
    business: "I used the maxims to analyze a real work chat with a colleague (A2).",
  },
  {
    weeks: "Week 3 to 4",
    title: "Persuasion (Ethos, Pathos, Logos) and Soft Skills",
    ideas: [
      "Ethos = credibility, Pathos = emotional bond, Logos = facts that matter to this audience.",
      '"Before you can convince an audience to accept anything you say, they have to accept you."',
      "Soft skills: speak simply, listen to understand (not to answer), know how others see you.",
    ],
    business: "a pitch needs all three: who I am, why it matters to you, and the proof.",
  },
  {
    weeks: "Week 4",
    title: "Nonverbal Communication and the Rule of Three (Vanessa Van Edwards, Joe Navarro)",
    ideas: [
      "Body language can support or contradict words.",
      "Hands visible, open posture and eye contact build trust.",
    ],
    business: "in a client call, my camera, posture and voice are part of the message.",
  },
  {
    weeks: "Week 5",
    title: "The Three V's (Verbal, Vocal, Visual)",
    ideas: [
      "How we talk, how we sound, how we look.",
      "Verbal: clarity, structure, relevance, language. Vocal: tone, pitch, volume, pace, pauses. Visual: eye contact, facial expressions, gestures, posture, appearance.",
      '"The audience receives the whole performance, not the words alone."',
    ],
    business: "before a demo, I check that my voice and my body say the same thing as my slides.",
  },
  {
    weeks: "Week 5 to 6",
    title: "Non-Prose Forms (NPF) and Data Commentary",
    ideas: [
      'NPF = "information transfer" (Swales, 1994): tables, charts, diagrams, maps, infographics, dashboards, timelines, Gantt charts, matrices.',
      'APA: everything that is not a table is a figure. Bold number, italic title in Title Case, all left aligned, "Note." under it.',
      "A data commentary explains what the data means, it does not just repeat the numbers.",
    ],
    business: "I build CRM dashboards at work, so I now think about how a manager will read them.",
  },
  {
    weeks: "Week 7 to 9",
    title: "Communication for Employment (Resume, Cover Letter, Interview)",
    ideas: [
      "A cover letter adds context to the resume, it does not repeat it. One page, about 250 words.",
      'Never "To whom it may concern". Prove every claim with a result.',
      "Ethos (education, internship), Pathos (passion), Logos (projects, experience).",
    ],
    business: "I used this to apply to a real Full Stack Engineer job posting.",
  },
  {
    weeks: "Week 10 to 11",
    title: "Persuasive Business Communicators (Guy Kawasaki, Vanessa Van Edwards, TED/TEDx)",
    ideas: [
      "Kawasaki: clarity, value proposition, make meaning.",
      "Van Edwards: nonverbal credibility, warmth first, then competence.",
      "TED/TEDx: practical messages people can act on.",
    ],
    business: "I used Kawasaki and Van Edwards to justify every design in Panaderia Delight.",
  },
];

// Major outputs only (assignment: "all written assignments, video presentations, and other major outputs").
export const works: Work[] = [
  {
    id: "a1",
    period: "weeks-1-4",
    title: "A1: Sell Yourself (video pitch)",
    type: "Individual",
    date: "2026-09-18",
    contribution: "Script, filming, CapCut editing",
    grade: "100/100",
    media: [{ kind: "youtube", id: "W6EnWoTk890" }],
  },
  {
    id: "a2",
    period: "weeks-1-4",
    title: "A2: Communication Analysis (8 C's and Grice)",
    type: "Individual",
    date: "2026-09-24",
    contribution: "Whole task",
    media: [{ kind: "file", href: "/assets/a2-communication-analysis.pdf", label: "PDF" }],
  },
  {
    id: "a3",
    period: "weeks-1-4",
    title: "A3: Refine Your Nonverbal and Verbal Cues",
    type: "Individual",
    date: "2026-09-28",
    contribution: "Whole task",
    grade: "45/45",
    feedback:
      "Ms. Bensal said my realizations and promises were brilliant, and she hoped I would keep them in the next video tasks. I tried to keep them in my next videos: look at the camera, use my hands and pause before the key message.",
    media: [{ kind: "file", href: "/assets/a3-nonverbal-verbal-cues.pdf", label: "PDF" }],
  },
  {
    id: "quiz1-part1",
    period: "weeks-5-8",
    title: "Quiz 1 Part 1: NPF (in class)",
    type: "Individual",
    date: "2026-10-08",
    contribution: "Whole task",
    grade: "60/60",
    feedback:
      "Ms. Bensal gave me a perfect score, but she reminded me to always keep consistency and coherence, especially in the discussion part. Now I check that each idea follows the one before it.",
    media: [{ kind: "file", href: "/assets/quiz1-part1-npf.pdf", label: "PDF" }],
  },
  {
    id: "quiz1-part2",
    period: "weeks-5-8",
    title: "Quiz 1 Part 2: NPF and Data Commentary (group, BLK Cosmetics)",
    type: "Group",
    group: "Group 3",
    date: "2026-10-22",
    contribution:
      'Table 2 "Customer Ratings of BLK Cosmetics on Shopee and Lazada" and my video part',
    media: [
      { kind: "youtube", id: "y2uFjHFs68A" },
      { kind: "file", href: "/assets/quiz1-part2-blk-deck.pdf", label: "Group deck (PDF)" },
    ],
  },
  {
    id: "first-peer-evaluation",
    period: "weeks-5-8",
    title: "First Peer Evaluation (Group 3 evaluates Group 4)",
    type: "Individual",
    date: "2026-10-26",
    contribution: "Whole task",
    grade: "30/30",
    media: [{ kind: "file", href: "/assets/first-peer-evaluation.pdf", label: "PDF" }],
  },
  {
    id: "cover-letter",
    period: "weeks-9-11",
    title: "Mock Cover Letter and Resume (Red Core IT Solutions)",
    type: "Individual",
    date: "2026-11-05",
    contribution: "Whole task",
    grade: "90/100",
    feedback:
      "Ms. Bensal told me to say my intention to apply in the first sentences, and to explain what EOR Consultants is before my personal claims. Next time, I will start with the job I want and give background on the company first.",
    media: [
      { kind: "file", href: "/assets/mock-cover-letter.pdf", label: "Cover letter (PDF)" },
      { kind: "file", href: "/assets/mock-resume.pdf", label: "Resume (PDF)" },
    ],
  },
  {
    id: "panaderia-delight",
    period: "weeks-9-11",
    title: "Quiz 2 Part 1: Panaderia Delight business proposal",
    type: "Group",
    group: "Group 3",
    date: "2026-11-27",
    contribution:
      "Section 1 Visual and Brand Communication (8 slides: brand identity, menu, social media pages, TikTok script, promo flyer, packaging, Suki Card, Trend Bake poster) + beautify with Andrei and Miguel",
    grade: "98/100",
    feedback:
      "Ms. Bensal liked our tagline, our menu that shows how much customers can save, and the Suki Card and Trend Bake ideas, which were in my section. She said our packaging options were still limited. Next time, I will design more packaging options.",
    media: [
      { kind: "images", prefix: "panaderia-", alt: "Panaderia Delight, my Visual and Brand Communication section, page" },
      { kind: "file", href: "/assets/panaderia-delight.pdf", label: "Full proposal (PDF)" },
    ],
  },
  {
    id: "second-peer-evaluation",
    period: "weeks-9-11",
    title: "Second Peer Evaluation (Quiz 2 Part 2)",
    type: "Individual",
    date: "2026-11-26",
    contribution: "Whole task",
    grade: "40/50",
    feedback:
      "Ms. Bensal asked why I wrote about only two groupmates, and told me she explained it clearly in our recorded lecture. I learned to listen to the full instructions, not only read the table.",
    media: [{ kind: "file", href: "/assets/second-peer-evaluation.pdf", label: "PDF" }],
  },
];

// Key = work id. Works without an entry have no reflection yet.
export const reflections: Record<string, string> = {
  a1: "This was my first video in English in front of a camera, and I was not confident. I talked too fast and I sometimes looked away from the lens. Later, in A3, I listed what to fix: stand up, look at the camera until the end, use my hands and pause before the key message. This task showed me that in business, people buy the person before the product (Ethos).",
  a2: 'I analyzed a real chat with a colleague about a CRM dashboard. I saw that some of my messages were too short and missed context, so the other person had to ask again (Completeness, Quantity). I now add the "what, when and why" before I send a work message. It saves time for everyone on the team.',
  a3: "I watched my own video and judged it with the three V's. It was uncomfortable, but it was the most useful exercise of the term. I made concrete promises for my next videos and I used them in the group video for Quiz 1. I learned that my voice and body must say the same thing as my words.",
  "quiz1-part1":
    "I made Table 1 about Apple's net sales by category from 2023 to 2025, using Apple's 2025 annual report. The challenge was to go further than describing the trends. In my commentary, I added a prediction, an implication and a recommendation based on the Ansoff Growth Matrix. I learned that data only helps a business when it leads to a decision.",
  "quiz1-part2":
    "I made Table 2 about customer ratings of BLK Cosmetics on Shopee and Lazada and explained it on video. The hardest part was APA format: bold number, italic title, Title Case and alignment. I learned that a good table answers one question fast, and the commentary must say what the numbers mean, not repeat them.",
  "first-peer-evaluation":
    "Scoring another group made me look at presentations like a teacher. I noticed that the best speaker was not the one with the most content, but the one with clear structure and good eye contact. I also learned a small but real lesson: submit a PDF, not a Word file, so the teacher sees it correctly.",
  "cover-letter":
    "I wrote a cover letter for a real Full Stack Engineer job. My first idea was to list all my skills, but the lesson told me to connect each skill to what the company needs. I kept it to one page, about 240 words, and I proved my claims with my internship and projects. This is the document I will actually use for my next job search.",
  "panaderia-delight":
    "I was in charge of the Visual and Brand Communication section. I made eight materials, and for each one I explained why it works with Kawasaki, Van Edwards and TED. The biggest challenge was staying consistent with my group: prices, product names and even the font had to match their parts. It taught me that in a real business, the brand is not one nice design, it is the same message everywhere.",
  "second-peer-evaluation":
    "I reflected on how our group communicated in our chat. I saw my own mistake: I sometimes answered only half of a message or only reacted with a like. My teacher also asked why I only wrote about two groupmates, so I learned to read the instructions for the whole group, not only the table. Next time I will reply fully and confirm decisions in words.",
};

export const progress: ProgressRow[] = [
  {
    area: "Speaking",
    before: "Fast, looking away, little hand use (A1)",
    after: "Slower, looking at the camera, pauses before key points (Quiz 1 video)",
    beforeWork: "a1",
    afterWork: "quiz1-part2",
  },
  {
    area: "Writing",
    before: "Short work messages without context (A2)",
    after: "Complete, one page cover letter with proof (Mock Cover Letter)",
    beforeWork: "a2",
    afterWork: "cover-letter",
  },
  {
    area: "Visual",
    before: "Text heavy slides",
    after: '"Less text, more evidence" brand materials (Quiz 2)',
    afterWork: "panaderia-delight",
  },
];

export const closing =
  "COMSKIL changed how I see my job. As a developer I thought the code speaks for itself. Now I know that a clear email, a confident voice and one good chart can decide if a project is accepted. I will keep using the 8 C's and the three V's in my internship, in my last year at Epitech and in my career.";


export const contact = {
  email: "raphael_chanliongco@dlsu.edu.ph",
  linkedin: "https://www.linkedin.com/in/raphael-chanliongco",
};

// Thank-you page. DRAFT: written from your notes, rewrite it in your own words.
export const thankYou = {
  intro:
    "I came from Paris to De La Salle University in Manila as an exchange student. This term, two teachers helped me speak and write better in English.",
  teachers: [
    {
      name: "Sir Richard Rillo",
      photo: "richard-rillo",
      when: "Mondays, 2:30 to 4:00 pm, in person",
      message:
        "Thank you for every Monday class on campus. Learning face to face, in a new country, made a real difference for me.",
    },
    {
      name: "Ms. Edwina Bensal",
      photo: "edwina-bensal",
      when: "Thursdays, 2:30 to 4:00 pm, online",
      message:
        "Thank you for your Thursday classes. I only met you online, and I really wish I could have met you in person. You were always so kind to me, an exchange student far from home.",
    },
  ],
  closing: "Merci, and maraming salamat po!",
} as const;

// Chapter of a lesson, from the last number of its weeks label ("Week 7 to 9" -> 9 -> Weeks 9–11).
export function lessonPeriod(lesson: Lesson): PeriodId {
  const last = Number(lesson.weeks.match(/\d+/g)?.at(-1));
  const period = periods.find((p) => last <= p.lastWeek);
  if (!period) throw new Error(`No chapter for lesson weeks "${lesson.weeks}"`);
  return period.id;
}

// Optional videos: null hides the slot. heroVideo shows above the About text, closingVideo in Progress.
export const heroVideo: { id: string; title: string } | null = null;
export const closingVideo: { id: string; title: string } | null = null;

// Required by the syllabus, shown in the footer of every page.
export const aiDeclaration =
  "I used Claude (Anthropic) to build the website, and check my grammar if I didn't do any mistakes in my own words. All the works here are mine, from this term.";
