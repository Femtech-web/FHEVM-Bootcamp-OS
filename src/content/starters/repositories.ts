export type RepositoryPack = {
  week: number;
  starterRepo: string;
  solutionRepo: string;
  includes: string[];
};

export const REPOSITORY_PACKS: RepositoryPack[] = [
  {
    week: 1,
    starterRepo: "github.com/Femtech-web/FHEVM-Bootcamp-Code/tree/main/starter/week-1",
    solutionRepo: "github.com/Femtech-web/FHEVM-Bootcamp-Code/tree/main/solutions/week-1",
    includes: [
      "Hardhat scaffold",
      "Baseline Solidity contract",
      "Setup checklist"
    ]
  },
  {
    week: 2,
    starterRepo: "github.com/Femtech-web/FHEVM-Bootcamp-Code/tree/main/starter/week-2",
    solutionRepo: "github.com/Femtech-web/FHEVM-Bootcamp-Code/tree/main/solutions/week-2",
    includes: [
      "ACL starter module",
      "Test skeleton",
      "Edge-case prompts"
    ]
  },
  {
    week: 3,
    starterRepo: "github.com/Femtech-web/FHEVM-Bootcamp-Code/tree/main/starter/week-3",
    solutionRepo: "github.com/Femtech-web/FHEVM-Bootcamp-Code/tree/main/solutions/week-3",
    includes: [
      "ERC-7984 wrapper integration",
      "Relayer SDK frontend hooks",
      "UI state templates"
    ]
  },
  {
    week: 4,
    starterRepo: "github.com/Femtech-web/FHEVM-Bootcamp-Code/tree/main/starter/week-4",
    solutionRepo: "github.com/Femtech-web/FHEVM-Bootcamp-Code/tree/main/solutions/week-4",
    includes: [
      "Deployment pipeline skeleton",
      "Security checklist template",
      "Capstone demo script template"
    ]
  }
];
