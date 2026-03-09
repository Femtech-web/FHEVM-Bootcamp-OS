export type GlossaryTerm = {
  term: string;
  simpleDefinition: string;
  whyItMatters: string;
};

export const GLOSSARY_TERMS: GlossaryTerm[] = [
  {
    term: "FHE (Fully Homomorphic Encryption)",
    simpleDefinition: "A way to compute on encrypted data without decrypting it first.",
    whyItMatters: "It allows smart contracts to keep sensitive values private while still processing them."
  },
  {
    term: "FHEVM",
    simpleDefinition: "A blockchain execution model that supports confidential smart contract logic using FHE.",
    whyItMatters: "It enables privacy-preserving dApps with on-chain verifiability."
  },
  {
    term: "Encrypted Handle",
    simpleDefinition: "A reference to encrypted data used by contracts and relayer workflows.",
    whyItMatters: "Developers use handles to operate on confidential values safely."
  },
  {
    term: "ACL (Access Control List)",
    simpleDefinition: "Rules that define who can access or decrypt specific confidential values.",
    whyItMatters: "Without ACL, private data can be exposed or misused."
  },
  {
    term: "User Decryption",
    simpleDefinition: "A decryption flow where an authorized user can view confidential values they are allowed to see.",
    whyItMatters: "It creates a secure way for end users to inspect their private balances or results."
  },
  {
    term: "Public Decryption",
    simpleDefinition: "A decryption flow used when a value should become public under explicit contract logic.",
    whyItMatters: "It supports workflows where final outputs can be disclosed without exposing intermediate data."
  },
  {
    term: "ERC-7984",
    simpleDefinition: "A confidential token standard for encrypted balances and transfers.",
    whyItMatters: "It provides interoperable primitives for confidential token use cases."
  },
  {
    term: "Relayer SDK",
    simpleDefinition: "A client toolkit that helps frontend apps encrypt inputs and request decryption securely.",
    whyItMatters: "It simplifies FHE integration for web developers building user-facing dApps."
  }
];
