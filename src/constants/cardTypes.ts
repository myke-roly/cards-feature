export enum CardType {
  CREDIT = 'credit',
  DEBIT = 'debit',
  ADDITIONAL = 'additional',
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
