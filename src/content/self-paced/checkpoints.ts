export type SelfPacedCheckpoint = {
  week: number;
  targetHours: string;
  checkpoints: string[];
  passCriteria: string[];
};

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
    ]
  }
];
