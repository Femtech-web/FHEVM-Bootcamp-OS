export type AppView = "curriculum" | "instructor" | "self-paced" | "starters" | "glossary";

export const APP_VIEWS: Array<{ id: AppView; label: string }> = [
  { id: "curriculum", label: "Curriculum" },
  { id: "instructor", label: "Instructor" },
  { id: "self-paced", label: "Self-Paced" },
  { id: "starters", label: "Starter/Solutions" },
  { id: "glossary", label: "Glossary" }
];
