import { Sigma, Brain, BookOpen, Landmark } from "lucide-react";

export const SECTIONAL_COUNTS = {
  "quantitative-aptitude": {
    label: "Quantitative Aptitude", icon: Sigma, color: "#22c55e", total: 863,
    topics: [
      ["simplification", "Simplification", 54], ["geometry", "Geometry", 44],
      ["number-system", "Number System", 39], ["mensuration", "Mensuration", 38],
      ["profit-loss", "Profit & Loss", 35], ["algebra", "Algebra", 34],
      ["trigonometry", "Trigonometry", 32], ["data-interpretation", "Data Interpretation", 29],
      ["average", "Average", 21], ["time-work", "Time & Work", 21],
      ["percentage", "Percentage", 20], ["time-speed-distance", "Time, Speed & Distance", 19],
      ["ratio-proportion", "Ratio & Proportion", 16], ["simple-interest", "Simple Interest", 13],
      ["compound-interest", "Compound Interest", 10], ["discount", "Discount", 8],
      ["pipes-cisterns", "Pipes & Cisterns", 3], ["boats-streams", "Boats & Streams", 2],
      ["trains", "Trains", 2],
    ],
  },
  "reasoning": {
    label: "Reasoning", icon: Brain, color: "#f97316", total: 693,
    topics: [
      ["analogy", "Analogy", 60], ["coding-decoding", "Coding-Decoding", 49],
      ["figure-based", "Figure Based", 43], ["series", "Series", 31],
      ["classification", "Classification", 22], ["mathematical-operations", "Mathematical Operations", 18],
      ["blood-relations", "Blood Relations", 16], ["syllogism", "Syllogism", 15],
      ["mirror-image", "Mirror Image", 11], ["paper-folding", "Paper Folding", 10],
      ["puzzle", "Puzzle", 10], ["venn-diagram", "Venn Diagram", 10],
      ["direction-distance", "Direction & Distance", 9], ["seating-arrangement", "Seating Arrangement", 8],
      ["calendar", "Calendar", 7], ["ranking-order", "Ranking & Order", 5],
      ["statement-conclusion", "Statement & Conclusion", 5],
    ],
  },
  "english": {
    label: "English", icon: BookOpen, color: "#3b82f6", total: 535,
    topics: [
      ["reading-comprehension", "Reading Comprehension", 75], ["idioms-phrases", "Idioms & Phrases", 29],
      ["grammar", "Grammar", 26], ["fill-in-the-blanks", "Fill in the Blanks", 20],
      ["vocabulary", "Vocabulary", 20], ["cloze-test", "Cloze Test", 19],
      ["error-spotting", "Error Spotting", 16], ["active-passive", "Active/Passive", 14],
      ["antonyms", "Antonyms", 14], ["synonyms", "Synonyms", 13],
      ["direct-indirect", "Direct/Indirect", 10], ["spelling", "Spelling", 10],
      ["one-word-substitution", "One Word Substitution", 9], ["para-jumbles", "Para Jumbles", 7],
      ["sentence-improvement", "Sentence Improvement", 3], ["tenses", "Tenses", 2],
    ],
  },
  "general-awareness": {
    label: "General Awareness", icon: Landmark, color: "#ef4444", total: 863,
    topics: [
      ["geography", "Geography", 68], ["static-gk", "Static GK", 63],
      ["polity", "Polity", 59], ["economics", "Economics", 54],
      ["current-affairs", "Current Affairs", 51], ["modern-history", "Modern History", 44],
      ["computer-awareness", "Computer Awareness", 42], ["art-culture", "Art & Culture", 38],
      ["biology", "Biology", 34], ["ancient-history", "Ancient History", 30],
      ["medieval-history", "Medieval History", 30], ["chemistry", "Chemistry", 21],
      ["physics", "Physics", 17], ["science-technology", "Science & Technology", 16],
      ["general-science", "General Science", 10], ["environment", "Environment", 9],
      ["constitution", "Constitution", 1],
    ],
  },
};

export const FULL_MOCK_PROVIDERS = [
  { key: "testbook", label: "Testbook", count: 415 },
  { key: "oliveboard", label: "Oliveboard", count: 1287 },
  { key: "rbe-mocks", label: "RBE Mocks", count: 198 },
  { key: "pundits", label: "Pundits", count: 13 },
];
export const OTHER_EXAMS_COUNT = 142;

export const RECENT_SEED = [
  { id: "seed-1", title: "SSC CGL Tier 1 Mock #24", provider: "Testbook", score: 82, total: 100, when: "Today", color: "#ef4444" },
  { id: "seed-2", title: "SSC CGL Sectional Mock", provider: "Oliveboard", score: 34, total: 50, when: "Yesterday", color: "#f97316" },
  { id: "seed-3", title: "Number System Practice", provider: "RBE", score: 18, total: 25, when: "2 days ago", color: "#22c55e" },
  { id: "seed-4", title: "Modern History PYQ", provider: "Pundits", score: 21, total: 25, when: "3 days ago", color: "#ef4444" },
];

export const WEAK_TOPICS = [
  { key: "percentage", label: "Percentage", subject: "quantitative-aptitude", acc: 58 },
  { key: "time-work", label: "Time & Work", subject: "quantitative-aptitude", acc: 61 },
  { key: "syllogism", label: "Syllogism", subject: "reasoning", acc: 65 },
  { key: "modern-history", label: "Modern History", subject: "general-awareness", acc: 63 },
];

export const SUBJECT_PROGRESS_BASE = {
  "quantitative-aptitude": { label: "Quantitative Aptitude", solved: 342, total: 800, acc: 72, color: "#22c55e", icon: Sigma },
  "reasoning": { label: "Reasoning", solved: 284, total: 800, acc: 68, color: "#f97316", icon: Brain },
  "english": { label: "English", solved: 284, total: 800, acc: 71, color: "#3b82f6", icon: BookOpen },
  "general-awareness": { label: "General Awareness", solved: 260, total: 800, acc: 65, color: "#ef4444", icon: Landmark },
};
