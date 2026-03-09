import type { HomeworkAssignment } from "@/types/curriculum";

export const HOMEWORK_ASSIGNMENTS: HomeworkAssignment[] = [
  {
    id: "hw-1",
    week: 1,
    title: "Confidential Counter Contract",
    summary: "Build and deploy a basic encrypted counter contract with clear setup instructions.",
    deliverables: [
      "Contract source code + deployment script",
      "README with local setup steps",
      "Short demo video (2-3 mins) showing encrypted logic running"
    ],
    grading: [
      { criterion: "Correct FHE contract conversion", weight: 40, expectations: "Core logic works with encrypted types." },
      { criterion: "Setup reproducibility", weight: 30, expectations: "Another developer can run it with your guide." },
      { criterion: "Clarity of explanation", weight: 30, expectations: "Problem, approach, and result are easy to follow." }
    ]
  },
  {
    id: "hw-2",
    week: 2,
    title: "ACL + Decrypt Flow Lab",
    summary: "Implement role-aware decrypt permissions and test both valid and invalid decrypt requests.",
    deliverables: [
      "Contract with ACL-protected decrypt path",
      "Hardhat test file covering success and rejection cases",
      "One-page risk notes describing your ACL choices"
    ],
    grading: [
      { criterion: "ACL correctness", weight: 45, expectations: "Only authorized entities can decrypt." },
      { criterion: "Test depth", weight: 35, expectations: "Includes edge cases and failure assertions." },
      { criterion: "Security reasoning", weight: 20, expectations: "Risk notes justify your permission model." }
    ]
  },
  {
    id: "hw-3",
    week: 3,
    title: "Confidential Token Wallet Flow",
    summary: "Implement wrap/unwrap/send with encrypted input handling and user decrypt balance display.",
    deliverables: [
      "Frontend flow with input encryption",
      "Contract calls for token actions",
      "UX states for hidden/decrypted balance and tx lifecycle"
    ],
    grading: [
      { criterion: "End-to-end functionality", weight: 40, expectations: "All token actions work with real state updates." },
      { criterion: "Relayer integration quality", weight: 35, expectations: "Encryption/decryption implementation is correct." },
      { criterion: "UX quality", weight: 25, expectations: "User can understand encrypted states without confusion." }
    ]
  },
  {
    id: "hw-4",
    week: 4,
    title: "Production Capstone",
    summary: "Ship a real confidential dApp with security model, deployment proof, and technical walkthrough.",
    deliverables: [
      "Deployed app + contract addresses",
      "Architecture and security documentation",
      "Final demo pitch (max 5 mins)"
    ],
    grading: [
      { criterion: "Production readiness", weight: 40, expectations: "Project can be used and reviewed immediately." },
      { criterion: "Security posture", weight: 30, expectations: "Threats and mitigations are documented and implemented." },
      { criterion: "Communication quality", weight: 30, expectations: "Demo and docs communicate value clearly." }
    ]
  }
];
