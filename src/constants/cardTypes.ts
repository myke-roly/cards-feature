// Shared enums
export enum CardType {
  CREDIT = 'credit',
  DEBIT = 'debit',
  ADDITIONAL = 'additional',
}

export enum CardVariant {
  PHYSICAL = 'physical',
  VIRTUAL = 'virtual',
}

// Shared labels
export const CARD_TYPE_LABELS: Record<CardType, string> = {
  [CardType.CREDIT]: 'Crédito',
  [CardType.DEBIT]: 'Débito',
  [CardType.ADDITIONAL]: 'Adicional',
};

export const CARD_VARIANT_LABELS: Record<CardVariant, string> = {
  [CardVariant.PHYSICAL]: 'Física',
  [CardVariant.VIRTUAL]: 'Virtual',
};

export const CARD_TYPE_ORDER: CardType[] = [
  CardType.CREDIT,
  CardType.DEBIT,
  CardType.ADDITIONAL,
];

// Re-export from specific card types
export {
  CreditCardStatus,
  CREDIT_CARD_STATUS_LABELS,
  CREDIT_CARD_STATUS_COLORS,
  CREDIT_CARD_COLOR,
  CREDIT_CARD_SCENARIOS,
} from './creditCardTypes';

export {
  DebitCardStatus,
  DEBIT_CARD_STATUS_LABELS,
  DEBIT_CARD_STATUS_COLORS,
  DEBIT_CARD_COLOR,
} from './debitCardTypes';

export {
  AdditionalCardStatus,
  ADDITIONAL_CARD_STATUS_LABELS,
  ADDITIONAL_CARD_STATUS_COLORS,
  ADDITIONAL_CARD_COLOR,
  MAX_ADDITIONAL_CARDS,
  ADDITIONAL_CARD_SCENARIOS,
} from './additionalCardTypes';
