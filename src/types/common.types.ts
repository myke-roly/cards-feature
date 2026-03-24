import { CardType, CardVariant } from '../constants/cardTypes';
import { CreditCardStatus } from '../constants/creditCardTypes';
import { DebitCardStatus } from '../constants/debitCardTypes';
import { AdditionalCardStatus } from '../constants/additionalCardTypes';
import { CreditCardProductType } from '../constants/creditCardBackend.types';
import { CreditCardData, CreditCardState } from './credit/creditCardData.types';
import { DebitCardData } from './debit/debitCardData.types';
import { AdditionalCardData, AdditionalCardCollection } from './additional/additionalCardData.types';

// Re-export from credit types
export * from './credit';

// Re-export from debit types
export * from './debit';

// Re-export from additional types
export * from './additional';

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
  productType?: CreditCardProductType;
  gradientColors?: [string, string];
}

export interface UseCardSwitchReturn extends CardSwitchState {
  setActiveType: (type: CardType) => void;
  cardSummaries: CardSummary[];
  activeGradientColors: [string, string];
  activeStatusColor: string;
}
