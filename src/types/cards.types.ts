import { CardType } from '../constants/cardTypes';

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
  type: CardType.CREDIT;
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

export interface DebitCardData {
  type: CardType.DEBIT;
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
  type: CardType.ADDITIONAL;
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

export type CardData = CreditCardData | DebitCardData | AdditionalCardData;

export interface CardSwitchState {
  activeType: CardType;
  cardData: CardData | null;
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
}

export interface UseCardSwitchReturn extends CardSwitchState {
  setActiveType: (type: CardType) => void;
  cardSummaries: CardSummary[];
}
