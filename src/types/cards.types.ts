import { CardType, CardVariant } from '../constants/cardTypes';

export enum CreditCardStatus {
  ENABLED = 'enabled',
  ACCEPTED = 'accepted',
  CANCELLED = 'cancelled',
}

export enum DebitCardStatus {
  ACTIVE = 'active',
  BLOCKED = 'blocked',
  EXPIRED = 'expired',
}

export enum AdditionalCardStatus {
  ACTIVE = 'active',
  PENDING = 'pending',
  CANCELLED = 'cancelled',
}

export interface CreditCardData {
  id: string;
  type: CardType.CREDIT;
  variant: CardVariant;
  status: CreditCardStatus;
  cardNumber: string;
  holderName: string;
  expirationDate: string;
  creditLimit: number;
  usedBalance: number;
  availableBalance: number;
  cutoffDate: string;
  minimumPayment: number;
  totalPayment: number;
}

export interface CreditCardState {
  virtualCard: CreditCardData | null;
  physicalCard: CreditCardData | null;
}

export interface DebitCardData {
  id: string;
  type: CardType.DEBIT;
  variant: CardVariant;
  status: DebitCardStatus;
  cardNumber: string;
  holderName: string;
  expirationDate: string;
  availableBalance: number;
  linkedAccount: string;
  lastDeposit: number;
  lastDepositDate: string;
}

export interface AdditionalCardData {
  id: string;
  type: CardType.ADDITIONAL;
  variant: CardVariant.PHYSICAL;
  status: AdditionalCardStatus;
  cardNumber: string;
  holderName: string;
  expirationDate: string;
  creditLimit: number;
  usedBalance: number;
  availableBalance: number;
  mainCardHolder: string;
  relationship: string;
}

export interface AdditionalCardCollection {
  cards: AdditionalCardData[];
  activeCount: number;
  pendingCount: number;
  totalCount: number;
  canRequestMore: boolean;
}

export type CardData = CreditCardData | DebitCardData | AdditionalCardData;

export interface CardSwitchState {
  activeType: CardType;
  cardData: CardData | CreditCardState | AdditionalCardCollection | null;
  loading: boolean;
  error: string | null;
}

export type AnyCardStatus = CreditCardStatus | DebitCardStatus | AdditionalCardStatus;

export interface CardSummary {
  type: CardType;
  lastFourDigits: string;
  label: string;
  color: string;
  status: AnyCardStatus;
  isEnabled: boolean;
  variant: CardVariant;
  isVirtual: boolean;
  additionalCount?: number;
}

export interface UseCardSwitchReturn extends CardSwitchState {
  setActiveType: (type: CardType) => void;
  cardSummaries: CardSummary[];
}
