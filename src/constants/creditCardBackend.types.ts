export enum CreditCardPartnerType {
  VISA = 'visa',
  MASTERCARD = 'mastercard',
  AMEX = 'amex',
}

export enum CreditCardStatus {
  ACTIVE = 'active',
  PENDING = 'pending',
  BLOCKED = 'blocked',
  CANCELLED = 'cancelled',
  EXPIRED = 'expired',
}

export enum CreditCardType {
  CREDIT = 'credit',
  DEBIT = 'debit',
}

export enum CreditCardBrand {
  VISA = 'visa',
  MASTERCARD = 'mastercard',
  AMEX = 'amex',
}

export enum CreditCardProductType {
  CLASSIC = 'classic',
  GOLD = 'gold',
  PLATINUM = 'platinum',
  BLACK = 'black',
  SIGNATURE = 'signature',
}

export const PRODUCT_TYPE_COLORS: Record<CreditCardProductType, [string, string]> = {
  [CreditCardProductType.CLASSIC]: ['#1A73E8', '#4A90D9'],
  [CreditCardProductType.GOLD]: ['#F9AB00', '#FFD54F'],
  [CreditCardProductType.PLATINUM]: ['#9E9E9E', '#E0E0E0'],
  [CreditCardProductType.BLACK]: ['#1A1A1A', '#424242'],
  [CreditCardProductType.SIGNATURE]: ['#6200EE', '#B388FF'],
};

export const PRODUCT_TYPE_STATUS_COLORS: Record<CreditCardProductType, string> = {
  [CreditCardProductType.CLASSIC]: '#1A73E8',
  [CreditCardProductType.GOLD]: '#F9AB00',
  [CreditCardProductType.PLATINUM]: '#9E9E9E',
  [CreditCardProductType.BLACK]: '#1A1A1A',
  [CreditCardProductType.SIGNATURE]: '#6200EE',
};

export const PRODUCT_TYPE_LABELS: Record<CreditCardProductType, string> = {
  [CreditCardProductType.CLASSIC]: 'Classic',
  [CreditCardProductType.GOLD]: 'Gold',
  [CreditCardProductType.PLATINUM]: 'Platinum',
  [CreditCardProductType.BLACK]: 'Black',
  [CreditCardProductType.SIGNATURE]: 'Signature',
};

export enum CreditCardPaymentType {
  AUTOMATIC = 'automatic',
  MANUAL = 'manual',
}

export enum CreditCardDebitPaymentType {
  TOTAL = 'total',
  MINIMUM = 'minimum',
  PARTIAL = 'partial',
}
