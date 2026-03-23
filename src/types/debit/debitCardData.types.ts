import { CardType, CardVariant } from '../../constants/cardTypes';
import { DebitCardStatus } from '../../constants/debitCardTypes';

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
