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
    ],
    liveSessionPlan: [
      "15 mins FHEVM mental model recap in plain language",
      "25 mins live environment setup and validation run",
      "30 mins encrypted counter walkthrough and learner implementation start",
      "20 mins Q&A and homework expectation reset"
    ],
    gradingTurnaround: [
      "Acknowledge submissions within 24 hours",
      "Return rubric-scored feedback within 72 hours",
      "Flag setup blockers before the next live session starts"
    ],
    reviewCheckpoints: [
      "Learner can explain encrypted state vs plaintext state",
      "Local compile and test output is reproducible",
      "Handle-based access checks are understood before Week 2"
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
    ],
    liveSessionPlan: [
      "20 mins recap of Week 1 encrypted state model",
      "30 mins ACL and permission-grant walkthrough",
      "30 mins encrypted input and conditional logic lab",
      "20 mins rejection-path testing review"
    ],
    gradingTurnaround: [
      "Review ACL mistakes first because they block the rest of the week",
      "Return rubric notes within 72 hours with at least one security correction",
      "Escalate overly broad permissions before learners move forward"
    ],
    reviewCheckpoints: [
      "Employer and employee permissions are separated clearly",
      "Negative tests cover unauthorized access attempts",
      "Encrypted inputs and branching are implemented without plaintext leakage"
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
    ],
    liveSessionPlan: [
      "20 mins confidential token flow architecture recap",
      "30 mins frontend encrypt/decrypt and ABI wiring walkthrough",
      "25 mins live wrap, unwrap, send, and decrypt demo",
      "15 mins UX review focused on pending, error, and decrypted states"
    ],
    gradingTurnaround: [
      "Confirm end-to-end flow works before grading polish",
      "Return UX and relayer integration notes within 72 hours",
      "Require students to fix broken decrypt assumptions before Week 4"
    ],
    reviewCheckpoints: [
      "Starter frontend is wired to the correct ABI and deployment",
      "User decrypt works only for owned handles",
      "Public decrypt is explained as an explicit publication step"
    ]
  },
  {
    week: 4,
    facilitationTips: [
      "Make learners narrate the blind auction lifecycle from public funding to loser refund before they touch the frontend.",
      "Require proof that wrap, operator approval, reveal, and settlement each work before demo rehearsal."
    ],
    commonMistakes: [
      "Skipping ERC7984 operator setup before encrypted bidding.",
      "Treating the winner reveal as a plaintext read instead of a public decryption step."
    ],
    officeHourPlan: [
      "40 mins blind auction architecture and test review",
      "20 mins frontend demo rehearsal feedback"
    ],
    liveSessionPlan: [
      "20 mins capstone architecture review across token, wrapper, auction, and prize contracts",
      "25 mins encrypted bidding and settlement test walkthrough",
      "25 mins frontend demo rehearsal and deployment/runbook review",
      "20 mins peer critique on product clarity and technical correctness"
    ],
    gradingTurnaround: [
      "Prioritize end-to-end correctness over polish in the first pass",
      "Return final rubric feedback within 72 hours with deployment notes",
      "Require a replayable demo path before marking the capstone complete"
    ],
    reviewCheckpoints: [
      "Public ERC20 funding, ERC7984 wrap, and operator setup all work",
      "Blind auction reveal, claim, and loser refund are all demonstrable",
      "Runbook is strong enough for another developer to replay the capstone"
    ]
  }
];
