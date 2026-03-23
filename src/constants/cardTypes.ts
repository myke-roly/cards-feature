export enum CardType {
  CREDIT = 'credit',
  DEBIT = 'debit',
  ADDITIONAL = 'additional',
}

export enum CreditCardStatus {
  ENABLED = 'enabled',
  ACCEPTED = 'accepted',
  CANCELLED = 'cancelled',
}

export const CARD_TYPE_LABELS: Record<CardType, string> = {
  [CardType.CREDIT]: 'Crédito',
  [CardType.DEBIT]: 'Débito',
  [CardType.ADDITIONAL]: 'Adicional',
};

export const CARD_TYPE_ORDER: CardType[] = [
  CardType.CREDIT,
  CardType.DEBIT,
  CardType.ADDITIONAL,
];

export const CARD_TYPE_COLORS: Record<CardType, string> = {
  [CardType.CREDIT]: '#1A73E8',
  [CardType.DEBIT]: '#34A853',
  [CardType.ADDITIONAL]: '#EA4335',
};

export const CREDIT_CARD_STATUS_LABELS: Record<CreditCardStatus, string> = {
  [CreditCardStatus.ENABLED]: 'Activa',
  [CreditCardStatus.ACCEPTED]: 'Por habilitar',
  [CreditCardStatus.CANCELLED]: 'Cancelada',
};

export const CREDIT_CARD_STATUS_COLORS: Record<CreditCardStatus, string> = {
  [CreditCardStatus.ENABLED]: '#34A853',
  [CreditCardStatus.ACCEPTED]: '#F9AB00',
  [CreditCardStatus.CANCELLED]: '#EA4335',
};
