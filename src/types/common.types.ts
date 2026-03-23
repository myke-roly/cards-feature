import { CardType, CardVariant } from '../constants/cardTypes';
import { CreditCardStatus } from '../constants/creditCardTypes';
import { DebitCardStatus } from '../constants/debitCardTypes';
import { AdditionalCardStatus } from '../constants/additionalCardTypes';
import { CreditCardData, CreditCardState } from './creditCard.types';
import { DebitCardData } from './debitCard.types';
import { AdditionalCardData, AdditionalCardCollection } from './additionalCard.types';

// Re-export from specific types
export * from './creditCard.types';
export * from './debitCard.types';
export * from './additionalCard.types';

// Re-export status enums from constants
export { CreditCardStatus } from '../constants/creditCardTypes';
export { DebitCardStatus } from '../constants/debitCardTypes';
export { AdditionalCardStatus } from '../constants/additionalCardTypes';

// Union types
export type CardData = CreditCardData | DebitCardData | AdditionalCardData;

export type AnyCardStatus = CreditCardStatus | DebitCardStatus | AdditionalCardStatus;

// Card switch types
export interface CardSwitchState {
  activeType: CardType;
  cardData: CardData | CreditCardState | AdditionalCardCollection | null;
  loading: boolean;
  error: string | null;
}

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
