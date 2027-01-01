/**
 * Skills and technologies (single source of truth).
 *
 * Level meanings:
 * - "established": you have used this skill in a project (links to projects are
 *   generated automatically from each project's `technologies` field).
 * - "learning": you are currently studying it.
 * - "to-confirm": you have not confirmed the level yet. Shown as "To confirm".
 *
 * Per the brief, every skill starts as "to-confirm" until you supply levels.
 */

export type SkillLevel = "established" | "learning" | "to-confirm";

export interface Skill {
  name: string;
  level: SkillLevel;
}

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  skills: Skill[];
}

export const skillCategories: SkillCategory[] = [
  {
    id: "programming-data",
    title: "Programming and Data Analysis",
    description: "Cleaning, exploring and visualising data with code.",
    skills: [
      { name: "Python", level: "to-confirm" },
      { name: "SQL", level: "to-confirm" },
      { name: "Pandas", level: "to-confirm" },
      { name: "NumPy", level: "to-confirm" },
      { name: "Matplotlib", level: "to-confirm" },
      { name: "Seaborn", level: "to-confirm" },
    ],
  },
  {
    id: "business-intelligence",
    title: "Business Intelligence",
    description: "Modelling data and turning KPIs into clear reports.",
    skills: [
      { name: "Power BI", level: "to-confirm" },
      { name: "Power Query", level: "to-confirm" },
      { name: "DAX", level: "to-confirm" },
      { name: "Excel", level: "to-confirm" },
      { name: "Data Modelling", level: "to-confirm" },
    ],
  },
  {
    id: "machine-learning",
    title: "Machine Learning",
    description: "Building and evaluating predictive models.",
    skills: [
      { name: "Scikit-learn", level: "to-confirm" },
      { name: "Linear Regression", level: "to-confirm" },
      { name: "Ridge and Lasso Regression", level: "to-confirm" },
      { name: "Classification", level: "to-confirm" },
      { name: "K-Means Clustering", level: "to-confirm" },
      { name: "Model Evaluation", level: "to-confirm" },
      { name: "Time-Series Forecasting", level: "to-confirm" },
    ],
  },
  {
    id: "nlp",
    title: "Natural Language Processing",
    description: "Turning unstructured text into structured insight.",
    skills: [
      { name: "Text Preprocessing", level: "to-confirm" },
      { name: "Tokenisation", level: "to-confirm" },
      { name: "Stemming", level: "to-confirm" },
      { name: "Lemmatisation", level: "to-confirm" },
      { name: "TF-IDF", level: "to-confirm" },
      { name: "Sentiment Analysis", level: "to-confirm" },
      { name: "Naive Bayes", level: "to-confirm" },
      { name: "Text Classification", level: "to-confirm" },
    ],
  },
  {
    id: "software-systems",
    title: "Software and Systems Development",
    description: "Building practical web applications and management systems.",
    skills: [
      { name: "HTML", level: "to-confirm" },
      { name: "CSS", level: "to-confirm" },
      { name: "JavaScript", level: "to-confirm" },
      { name: "React", level: "to-confirm" },
      { name: "Next.js", level: "to-confirm" },
      { name: "Database Management", level: "to-confirm" },
      { name: "API Integration", level: "to-confirm" },
      { name: "AI-Assisted Coding", level: "to-confirm" },
      { name: "Vibe Coding", level: "to-confirm" },
    ],
  },
];

export const skillLevelLabels: Record<SkillLevel, string> = {
  established: "Established",
  learning: "Learning",
  "to-confirm": "To confirm",
};

export const skillLevelDescriptions: Record<SkillLevel, string> = {
  established: "Used in a real project (see the linked project).",
  learning: "Currently studying.",
  "to-confirm": "Level not confirmed yet.",
};
