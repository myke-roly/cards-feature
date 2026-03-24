import {
  CreditCardPartnerType,
  BackendCreditCardStatus,
  BackendCreditCardType,
  CreditCardBrand,
  CreditCardProductType,
  CreditCardPaymentType,
  CreditCardDebitPaymentType,
} from '../../constants';

export interface CreditCard {
  id: string;
  cardHolderId: string;
  accountId: string;
  partnerType: CreditCardPartnerType;
  cardMonthDuration: string;
  cardNumber: string;
  chipBrand: string;
  displayName: string;
  expirationDate: string;
  status: BackendCreditCardStatus;
  createdAt: string;
  updatedAt: string;
  corporateCard: boolean;
  isVirtual?: boolean;
}

export interface CreditCardPayment {
  id: string;
  paymentAccount: string;
  accountId: string;
  paymentType: CreditCardPaymentType;
  paymentDebit: CreditCardDebitPaymentType;
  paymentBranchOffice: string;
  cbu: string;
  stopDebit?: {
    requestDate: string;
    closingDate: string;
  };
}

export interface CreditCardStatement {
  closingDate: string;
  dueDate: string;
}

export interface CreditCardAccount {
  id: string;
  accountNumber: string;
  partnerType: CreditCardPartnerType;
  productTypeLabel: BackendCreditCardType;
  brand: CreditCardBrand;
  productType: CreditCardProductType;
  status: BackendCreditCardStatus;
  creditLimit: string;
  buyLimitKey: string;
  buyLimitValue: number;
  createdAt: string;
  updatedAt: string;
  payment: CreditCardPayment;
  currentStatement: CreditCardStatement;
  nextStatement: CreditCardStatement;
}

export interface CreditCardAccountResponse extends CreditCardAccount {
  cards: CreditCard[];
  additionals: CreditCard[];
}
