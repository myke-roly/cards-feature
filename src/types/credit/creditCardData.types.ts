import { CardType, CardVariant } from '../../constants/cardTypes';
import { CreditCardStatus } from '../../constants/creditCardTypes';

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
