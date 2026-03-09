export const SITE_META = {
  title: "FHEVM Bootcamp OS",
  subtitle: "Design the Ultimate FHEVM Bootcamp",
  description:
    "A production-ready 4-week curriculum for teaching developers how to build real confidential applications on Zama Protocol.",
  audience: [
    "Web3 developers with Solidity basics",
    "Smart contract engineers adding privacy",
    "Technical educators and community leaders"
  ]
};

export const LEARNING_MODES = [
  {
    id: "cohort",
    title: "Cohort Mode",
    summary: "Instructor-led with live sessions, office hours, and peer reviews."
  },
  {
    id: "self-paced",
    title: "Self-Paced Mode",
    summary: "Independent path with checkpoints, solution references, and weekly validation."
  }
] as const;
