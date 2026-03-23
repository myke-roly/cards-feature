import { CardType, CardVariant } from '../../constants/cardTypes';
import { AdditionalCardStatus } from '../../constants/additionalCardTypes';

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
