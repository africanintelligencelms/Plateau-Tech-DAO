export enum ProposalStatus {
  ACTIVE = 'Active',
  PASSED = 'Passed',
  REJECTED = 'Rejected',
  PENDING = 'Pending',
}

export interface Proposal {
  id: string;
  title: string;
  description: string;
  status: ProposalStatus;
  votesFor: number;
  votesAgainst: number;
  endDate: string;
}

export interface Transaction {
  id: string;
  type: 'Incoming' | 'Outgoing';
  amount: number;
  currency: string;
  date: string;
  description: string;
  toFrom: string;
}

export interface ChartData {
  name: string;
  value: number;
}

export enum AppView {
  LANDING = 'LANDING',
  ONBOARDING = 'ONBOARDING',
  DASHBOARD = 'DASHBOARD',
  GOVERNANCE = 'GOVERNANCE',
  DOCS = 'DOCS',
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  isThinking?: boolean;
}