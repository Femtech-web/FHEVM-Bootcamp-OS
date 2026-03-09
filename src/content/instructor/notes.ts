import type { InstructorNote } from "@/types/curriculum";

export const INSTRUCTOR_NOTES: InstructorNote[] = [
  {
    week: 1,
    facilitationTips: [
      "Use plain analogies before introducing technical terms.",
      "Live-code setup once, then let learners repeat with checkpoints."
    ],
    commonMistakes: [
      "Skipping environment verification before coding.",
      "Confusing encrypted value handles with plaintext values."
    ],
    officeHourPlan: [
      "30 mins environment troubleshooting",
      "30 mins code walkthrough and Q&A"
    ]
  },
  {
    week: 2,
    facilitationTips: [
      "Run ACL failure examples early to build security intuition.",
      "Ask learners to explain why each permission is needed."
    ],
    commonMistakes: [
      "Granting broad permissions by default.",
      "Not testing rejection paths."
    ],
    officeHourPlan: [
      "30 mins ACL pattern clinic",
      "30 mins test case review"
    ]
  },
  {
    week: 3,
    facilitationTips: [
      "Demonstrate UX states step-by-step for encrypted data.",
      "Encourage students to narrate what the user sees and why."
    ],
    commonMistakes: [
      "Missing loading/error states in token actions.",
      "Treating decrypt as always available."
    ],
    officeHourPlan: [
      "30 mins relayer debugging",
      "30 mins UI/UX critique"
    ]
  },
  {
    week: 4,
    facilitationTips: [
      "Use a deployment checklist and enforce proof for each step.",
      "Run peer review with rubric before final submission."
    ],
    commonMistakes: [
      "Weak security write-ups without concrete mitigations.",
      "Demos focusing on tech details but not user value."
    ],
    officeHourPlan: [
      "40 mins capstone architecture review",
      "20 mins demo rehearsal feedback"
    ]
  }
];
