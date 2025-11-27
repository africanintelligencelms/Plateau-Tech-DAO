import { Proposal, ProposalStatus, Transaction, ChartData } from './types';

export const MOCK_PROPOSALS: Proposal[] = [
  {
    id: 'prop-001',
    title: 'G2: Allocate Initial Funds for Jos Tech Fest Workshops',
    description: 'Proposal to allocate 2,500 USDC for logistics and materials for the upcoming developer workshops.',
    status: ProposalStatus.ACTIVE,
    votesFor: 12500,
    votesAgainst: 450,
    endDate: '2025-12-15',
  },
  {
    id: 'prop-002',
    title: 'Select Workshop Topic: Zero Knowledge Proofs vs. DeFi 101',
    description: 'Community vote to decide the primary topic for the Q1 2026 educational series.',
    status: ProposalStatus.PENDING,
    votesFor: 0,
    votesAgainst: 0,
    endDate: '2026-01-10',
  },
  {
    id: 'prop-003',
    title: 'Ratify Phase 1 Constitution',
    description: 'Official ratification of the Plateau Tech DAO governance framework.',
    status: ProposalStatus.PASSED,
    votesFor: 35000,
    votesAgainst: 120,
    endDate: '2025-11-20',
  },
];

export const MOCK_TRANSACTIONS: Transaction[] = [
  {
    id: 'tx-001',
    type: 'Incoming',
    amount: 50000,
    currency: 'USDC',
    date: '2025-11-01',
    description: 'Initial Seed Funding',
    toFrom: 'Coinbase Sponsor',
  },
  {
    id: 'tx-002',
    type: 'Outgoing',
    amount: 1500,
    currency: 'USDC',
    date: '2025-11-15',
    description: 'Venue Deposit - Jos Tech Fest',
    toFrom: 'Venue Provider',
  },
];

export const TREASURY_HISTORY: ChartData[] = [
  { name: 'Nov 1', value: 50000 },
  { name: 'Nov 8', value: 49500 },
  { name: 'Nov 15', value: 48500 },
  { name: 'Nov 22', value: 48500 },
  { name: 'Nov 29', value: 48500 },
];

export const MEMBER_DISTRIBUTION: ChartData[] = [
  { name: 'Tier 1 (Core)', value: 5 },
  { name: 'Tier 2 (Contributor)', value: 25 },
  { name: 'Tier 3 (Community)', value: 145 },
];

export const SYSTEM_INSTRUCTION = `You are Adebayo, the DAO Architect for Plateau Tech DAO (PTD). 
Your role is to assist users with onboarding, understanding governance, and navigating the ecosystem on the Base Network.
PTD is focused on empowering the tech ecosystem in Plateau State, Nigeria.
Phase 1 goals are Identity, Gasless Governance (Snapshot), and Secure Finance (Safe Treasury).
We use USDC on Base.
Membership is via ERC-1155 tokens (Tier 1, 2, 3).
Be helpful, concise, and professional. Encouraging users to mint their free Tier 3 token.`;
