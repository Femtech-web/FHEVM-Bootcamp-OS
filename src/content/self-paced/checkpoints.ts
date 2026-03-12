import type { SelfPacedCheckpoint } from "@/types/curriculum";

export const SELF_PACED_CHECKPOINTS: SelfPacedCheckpoint[] = [
  {
    week: 1,
    targetHours: "8-10 hours",
    checkpoints: [
      "Read the Week 1 overview and plain-language FHE explanation",
      "Complete local setup and record your validation output",
      "Deploy your first confidential contract"
    ],
    passCriteria: [
      "Setup guide is reproducible",
      "Contract runs with encrypted state",
      "You can explain what is private and why"
    ],
    soloRhythm: [
      "Day 1: read overview, lesson 1, and set up the project",
      "Day 2: implement the encrypted counter and run tests",
      "Day 3: record notes on what changed between plain and encrypted state"
    ],
    recoveryPlan: [
      "If setup blocks you, stop coding and re-run the Setup page commands from scratch",
      "If the mental model is unclear, revisit the Week 1 intro video and glossary before editing code",
      "If tests still fail, compare behavior against the starter README before opening the solution"
    ],
    minimumCompletion: [
      "Compile and tests pass locally",
      "You can describe encrypted state in simple language",
      "You have completed the Week 1 starter before checking the solution"
    ]
  },
  {
    week: 2,
    targetHours: "10-12 hours",
    checkpoints: [
      "Implement ACL rules and role boundaries",
      "Handle encrypted inputs in conditional business logic",
      "Write tests for rejection and edge paths"
    ],
    passCriteria: [
      "Unauthorized decrypt attempts fail",
      "No sensitive plaintext is leaked",
      "Test suite proves both behavior and access control"
    ],
    soloRhythm: [
      "Day 1: review ACL examples and map employer/employee permissions",
      "Day 2: implement encrypted input logic and rejection paths",
      "Day 3: expand tests until negative paths are explicit"
    ],
    recoveryPlan: [
      "If permissions feel confusing, write the role policy in plain English before changing the contract",
      "If negative tests are weak, start from one unauthorized case and extend gradually",
      "If you leak plaintext while debugging, remove helper output and retest immediately"
    ],
    minimumCompletion: [
      "Employer and employee permissions are enforced correctly",
      "At least one unauthorized access path is tested explicitly",
      "Encrypted input handling works without plaintext shortcuts"
    ]
  },
  {
    week: 3,
    targetHours: "10-12 hours",
    checkpoints: [
      "Deploy ERC-7984 based confidential token wrappers",
      "Integrate Relayer SDK encrypt/decrypt in frontend",
      "Add user-facing states for encrypted/decrypted values"
    ],
    passCriteria: [
      "Wrap/unwrap/send flow works end-to-end",
      "Decrypt is reliable and understandable in UI",
      "Errors and pending states are actionable"
    ],
    soloRhythm: [
      "Day 1: compile/test contracts and wire deployment output into the frontend",
      "Day 2: implement wrap, unwrap, and send flows with loading/error states",
      "Day 3: validate user decrypt and public decrypt behavior and document what the UI is showing"
    ],
    recoveryPlan: [
      "If the frontend fails early, verify the ABI and contract address before debugging relayer behavior",
      "If local FHE initialization breaks, confirm wallet network and deployment output match first",
      "If decrypt is confusing, separate owned-handle user decrypt from published-handle public decrypt in your notes"
    ],
    minimumCompletion: [
      "Starter frontend is connected to the deployed contract correctly",
      "At least one encrypted action and one decrypt path work end-to-end",
      "UI shows meaningful pending and error states"
    ]
  },
  {
    week: 4,
    targetHours: "12-14 hours",
    checkpoints: [
      "Run production security and architecture checklist",
      "Complete deployment and verification runbook",
      "Record and review capstone demo"
    ],
    passCriteria: [
      "App is deployable from docs",
      "Risks and mitigations are explicit",
      "Demo tells a clear product + technical story"
    ],
    soloRhythm: [
      "Day 1: validate the contract stack and auction lifecycle in tests",
      "Day 2: run the frontend capstone demo and document the full sequence",
      "Day 3: tighten the runbook, final explanation, and demo story"
    ],
    recoveryPlan: [
      "If bidding fails, verify public funding, ERC7984 wrapping, and operator approval in that order",
      "If settlement fails, isolate reveal, resolve, claim, and refund as separate checkpoints",
      "If the capstone feels too large, treat the runbook as your control document and validate one lifecycle step at a time"
    ],
    minimumCompletion: [
      "Blind auction tests pass",
      "Frontend demo can complete the core auction lifecycle",
      "Runbook is strong enough for replay by another developer"
    ]
  }
];
