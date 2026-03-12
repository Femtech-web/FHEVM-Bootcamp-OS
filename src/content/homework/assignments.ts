import type { HomeworkAssignment } from "@/types/curriculum";

export const HOMEWORK_ASSIGNMENTS: HomeworkAssignment[] = [
  {
    id: "hw-1",
    week: 1,
    title: "Confidential Counter Contract",
    summary: "Build and deploy an encrypted counter using euint64 state, FHE arithmetic, and handle-based access checks.",
    deliverables: [
      "Contract source code + deployment script",
      "README with local setup steps and access-control explanation",
      "Short demo video (2-3 mins) showing encrypted state updates and handle-based access checks"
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
    summary: "Implement role-aware encrypted salary permissions using external encrypted inputs and test valid/invalid access paths.",
    deliverables: [
      "Contract with ACL-protected encrypted salary path",
      "Hardhat test file covering success and rejection cases",
      "One-page risk notes describing your ACL choices"
    ],
    grading: [
      { criterion: "ACL correctness", weight: 45, expectations: "Only authorized entities can access salary handles." },
      { criterion: "Test depth", weight: 35, expectations: "Includes edge cases and failure assertions." },
      { criterion: "Security reasoning", weight: 20, expectations: "Risk notes justify your permission model." }
    ]
  },
  {
    id: "hw-3",
    week: 3,
    title: "Confidential Token Wallet Flow",
    summary: "Implement encrypted wrap/unwrap/send with relayer-style payload handling, user decrypt for owned handles, and explicit public decrypt publication.",
    deliverables: [
      "Frontend flow with encrypted payload handling (`handle`, `inputProof`) and copied `fhevm` runtime helpers",
      "Contract calls for encrypted token actions",
      "UX states for hidden/decrypted balance, explicit public publication, and tx lifecycle"
    ],
    grading: [
      { criterion: "End-to-end functionality", weight: 40, expectations: "All token actions work with real state updates." },
      { criterion: "Relayer integration quality", weight: 35, expectations: "Encryption, user decrypt, and public decrypt implementation are correct." },
      { criterion: "UX quality", weight: 25, expectations: "User can understand encrypted states without confusion." }
    ]
  },
  {
    id: "hw-4",
    week: 4,
    title: "ERC7984 Blind Auction Capstone",
    summary: "Ship a full-stack confidential blind auction with a public ERC20 funding token, ERC7984 wrapper, encrypted bids, winner reveal, claim flow, and loser refunds.",
    deliverables: [
      "Deployed blind auction stack: public token, ERC7984 wrapper, prize item, and auction contract addresses",
      "Frontend demo showing mint, wrap, bid, reveal, claim, and refund",
      "Architecture, security, and deployment runbook documentation",
      "Final demo pitch (max 5 mins)"
    ],
    grading: [
      { criterion: "Standard-path correctness", weight: 35, expectations: "Public token, ERC7984 wrapper, and auction lifecycle work together correctly." },
      { criterion: "Capstone completeness", weight: 40, expectations: "Bidding, reveal, claim, refund, and frontend demo are all operational." },
      { criterion: "Communication quality", weight: 25, expectations: "Runbook and demo explain the product and privacy value clearly." }
    ]
  }
];
