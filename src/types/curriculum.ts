export type DeliveryMode = "cohort" | "self-paced";

export type Lesson = {
  id: string;
  title: string;
  duration: string;
  objective: string;
  plainLanguageSummary: string;
  technicalFocus: string[];
  handsOnTask: string;
  successCheck: string;
};

export type HomeworkCriterion = {
  criterion: string;
  weight: number;
  expectations: string;
};

export type HomeworkAssignment = {
  id: string;
  week: number;
  title: string;
  summary: string;
  deliverables: string[];
  grading: HomeworkCriterion[];
};

export type InstructorNote = {
  week: number;
  facilitationTips: string[];
  commonMistakes: string[];
  officeHourPlan: string[];
};

export type WeekModule = {
  week: number;
  title: string;
  milestone: string;
  estimatedTime: string;
  introVideo: {
    title: string;
    embedUrl: string;
    duration: string;
    weekScope: string;
    buildOutcome: string;
    gradingFocus: string;
  };
  outcomes: string[];
  lessons: Lesson[];
  weekDeliverable: string;
  resources: Array<{ label: string; href: string }>;
};
