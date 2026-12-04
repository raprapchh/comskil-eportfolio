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
  "Hi, I'm Raph. I'm a French Filipino exchange student from Epitech Paris, studying at DLSU Manila for my fourth year. I'm a full stack developer, and I also worked as lead developer for a retirement consulting firm in Paris. COMSKIL taught me that good work is not enough. You also need to explain it clearly, to the right people, in the right way. This portfolio shows my journey this term.";

export const lessons: Lesson[] = [
  {
    weeks: "Week 1 to 2",
    title: "The 8 C's of Effective Communication",
    ideas: [
      "Clarity, Completeness, Conciseness, Concreteness, Consideration, Correctness, Courtesy, Coherence.",
      "Clarity means one possible meaning. Conciseness means fewer words. They are not the same thing.",
      "A spell checker does not catch wrong words, so always proofread.",
    ],
    business: "In a work message, a short and complete message can save a meeting.",
  },
  {
    weeks: "Week 1 to 2",
    title: "Grice's Maxims",
    ideas: [
      "Quantity (say enough, not too much), Quality (say only what is true), Relevance (stay on topic), Manner (be clear and in order).",
      'Breaking a maxim on purpose ("flouting") sends a hidden message.',
    ],
    business: "I used the maxims to check my real work messages with a colleague (A2).",
  },
  {
    weeks: "Week 3 to 4",
    title: "Persuasion (Ethos, Pathos, Logos) and Soft Skills",
    ideas: [
      "Ethos = credibility, Pathos = emotional bond, Logos = facts that matter to this audience.",
      '"Before you can convince an audience to accept anything you say, they have to accept you."',
      "Soft skills: speak simply, listen to understand (not to answer), know how others see you.",
    ],
    business: "In a pitch or a job interview, I need to show who I am, why it matters and the proof.",
  },
  {
    weeks: "Week 4",
    title: "Nonverbal Communication and the Rule of Three (Vanessa Van Edwards, Joe Navarro)",
    ideas: [
      "Body language can support or contradict words.",
      "Hands visible, open posture and eye contact build trust.",
    ],
    business: "In an online meeting, my posture, my face and my hands are also part of the message.",
  },
  {
    weeks: "Week 5",
    title: "The Three V's (Verbal, Vocal, Visual)",
    ideas: [
      "How we talk, how we sound, how we look.",
      "Verbal: clarity, structure, relevance, language. Vocal: tone, pitch, volume, pace, pauses. Visual: eye contact, facial expressions, gestures, posture, appearance.",
      '"The audience receives the whole performance, not the words alone."',
    ],
    business: "Before a demo, I check that my voice and my body say the same thing as my slides.",
  },
  {
    weeks: "Week 5 to 6",
    title: "Non-Prose Forms (NPF) and Data Commentary",
    ideas: [
      'NPF = "information transfer" (Swales, 1994): tables, charts, diagrams, maps, infographics, dashboards, timelines, Gantt charts, matrices.',
      'APA: everything that is not a table is a figure. Bold number, italic title in Title Case, all left aligned, "Note." under it.',
      "A data commentary explains what the data means, it does not just repeat the numbers.",
    ],
    business: "At my internship I built CRM dashboards, so I know a good chart must be easy to read for a manager.",
  },
  {
    weeks: "Week 7 to 9",
    title: "Communication for Employment (Resume, Cover Letter, Interview)",
    ideas: [
      "A cover letter adds context to the resume, it does not repeat it. One page, about 250 words.",
      'Never "To whom it may concern". Prove every claim with a result.',
      "Ethos (education, internship), Pathos (passion), Logos (projects, experience).",
    ],
    business: "I used it to apply to a real Full Stack Engineer job.",
  },
  {
    weeks: "Week 10 to 11",
    title: "Persuasive Business Communicators (Guy Kawasaki, Vanessa Van Edwards, TED/TEDx)",
    ideas: [
      "Kawasaki: clarity, value proposition, make meaning.",
      "Van Edwards: nonverbal credibility, warmth first, then competence.",
      "TED/TEDx: practical messages people can act on.",
    ],
    business: "I used Kawasaki and Van Edwards to explain every design in Panaderia Delight.",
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
    grade: "Not yet graded",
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
    grade: "Not yet graded",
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
  a1: "Talking in front of the camera was not really difficult for me. The hard part was the editing, because I had never edited a video in my life. I learned to do it with CapCut for this task. If one day I start my own business, these video and editing skills will help me sell my project.",
  a2: "I analyzed a real chat with a colleague about a CRM dashboard. I saw that our messages were sometimes not very explicit. I am not at my internship anymore, so I could not change it there, but I will keep it in mind for my next job.",
  a3: "I watched my self introduction video again and judged it with the three V's. I saw that I gave maybe too many details. Next time, I want to keep my message shorter and clearer. With a client, I need to be careful not to give too many technical details that only I understand, or I need to explain them well.",
  "quiz1-part1":
    "I made Table 1 about Apple's net sales by category from 2023 to 2025, using Apple's 2025 annual report. The challenge was to go further than describing the trends. In my commentary, I added a prediction, an implication and a recommendation based on the Ansoff Growth Matrix. I learned that data only helps a business when it leads to a decision.",
  "quiz1-part2":
    "I made Table 2 about customer ratings of BLK Cosmetics on Shopee and Lazada and explained it on video. I had to speak clearly and explicitly, and respect the APA rules. In my internship, we built a CRM that showed clients key numbers about their retirement, so the data had to be clear to help them understand their situation and trust us.",
  "first-peer-evaluation":
    "I watched and scored the video of Group 4. They already looked comfortable in front of the camera, more than me. It showed me what I need to work on for my next videos. Being comfortable in front of people means I can sell better to an audience.",
  "cover-letter":
    "I wrote a cover letter and a resume for a real Full Stack Engineer job. It was not really hard for me. The main thing was to learn how to sell myself.",
  "panaderia-delight":
    "I was in charge of the Visual and Brand Communication section. Doing the branding was new for me, because I had never done it before. It was not easy at the start, but once I found the idea, it was okay.",
  "second-peer-evaluation":
    "I reflected on how our group communicated during the project. I learned that I need to be clearer, even on small tasks. In a dev team, being clear helps everyone understand, so the work is smoother and we move faster.",
};

export const progress: ProgressRow[] = [
  {
    area: "Speaking",
    before: "Too many details in my self introduction (A1)",
    after: "Shorter, clear and explicit in my Quiz 1 video",
    beforeWork: "a1",
    afterWork: "quiz1-part2",
  },
  {
    area: "Writing",
    before: "Work messages not always explicit (A2)",
    after: "One page cover letter where I learned to sell myself",
    beforeWork: "a2",
    afterWork: "cover-letter",
  },
  {
    area: "Visual",
    before: "I had never done branding before",
    after: "Full brand materials for Panaderia Delight (Quiz 2)",
    afterWork: "panaderia-delight",
  },
];

export const closing =
  "Thank you to Sir Rillo and Ms. Bensal for this term. Thank you also for your kindness to me, an exchange student far from home.";


export const contact = {
  email: "raphael_chanliongco@dlsu.edu.ph",
  linkedin: "https://www.linkedin.com/in/raphael-chanliongco",
};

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
  "I used Claude (Anthropic) to help me build this website, write some short texts from my ideas, and check my grammar. All the works here are mine, from this term. My face and voice in the videos are real, not changed by AI.";
