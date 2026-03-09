export type AppView =
  | "overview"
  | "getting-started"
  | "setup"
  | "curriculum"
  | "assignments"
  | "resources"
  | "instructor-guide"
  | "solutions"
  | "glossary";

export const PRIMARY_VIEWS: Array<{ id: AppView; label: string }> = [
  { id: "overview", label: "Overview" },
  { id: "getting-started", label: "Getting Started" },
  { id: "setup", label: "Setup" }
];

export const SUPPORT_VIEWS: Array<{ id: AppView; label: string }> = [
  { id: "assignments", label: "Assignments" },
  { id: "resources", label: "Resources" },
  { id: "instructor-guide", label: "Instructor Guide" },
  { id: "solutions", label: "Solutions" },
  { id: "glossary", label: "Glossary" }
];
