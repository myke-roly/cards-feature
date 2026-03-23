export enum CardType {
  CREDIT = 'credit',
  DEBIT = 'debit',
  ADDITIONAL = 'additional',
}

export enum CardVariant {
  PHYSICAL = 'physical',
  VIRTUAL = 'virtual',
}

export enum CreditCardStatus {
  ENABLED = 'enabled',
  ACCEPTED = 'accepted',
  CANCELLED = 'cancelled',
}

export enum DebitCardStatus {
  ACTIVE = 'active',
  BLOCKED = 'blocked',
  EXPIRED = 'expired',
}

export enum AdditionalCardStatus {
  ACTIVE = 'active',
  PENDING = 'pending',
  CANCELLED = 'cancelled',
}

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

export const CARD_TYPE_COLORS: Record<CardType, string> = {
  [CardType.CREDIT]: '#1A73E8',
  [CardType.DEBIT]: '#34A853',
  [CardType.ADDITIONAL]: '#EA4335',
};

// Credit Card Status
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

// Debit Card Status
export const DEBIT_CARD_STATUS_LABELS: Record<DebitCardStatus, string> = {
  [DebitCardStatus.ACTIVE]: 'Activa',
  [DebitCardStatus.BLOCKED]: 'Bloqueada',
  [DebitCardStatus.EXPIRED]: 'Vencida',
};

export const DEBIT_CARD_STATUS_COLORS: Record<DebitCardStatus, string> = {
  [DebitCardStatus.ACTIVE]: '#34A853',
  [DebitCardStatus.BLOCKED]: '#F9AB00',
  [DebitCardStatus.EXPIRED]: '#EA4335',
};

// Additional Card Status
export const ADDITIONAL_CARD_STATUS_LABELS: Record<AdditionalCardStatus, string> = {
  [AdditionalCardStatus.ACTIVE]: 'Activa',
  [AdditionalCardStatus.PENDING]: 'Pendiente',
  [AdditionalCardStatus.CANCELLED]: 'Cancelada',
};

export const ADDITIONAL_CARD_STATUS_COLORS: Record<AdditionalCardStatus, string> = {
  [AdditionalCardStatus.ACTIVE]: '#34A853',
  [AdditionalCardStatus.PENDING]: '#F9AB00',
  [AdditionalCardStatus.CANCELLED]: '#EA4335',
};

export const MAX_ADDITIONAL_CARDS = 3;

export const CREDIT_CARD_SCENARIOS = {
  VIRTUAL_ONLY: 'virtual_only',
  PHYSICAL_ONLY: 'physical_only',
  BOTH: 'both',
} as const;

export const ADDITIONAL_CARD_SCENARIOS = {
  EMPTY: 'empty',
  SINGLE_ACTIVE: 'single_active',
  ACTIVE_WITH_PENDING: 'active_with_pending',
  MULTIPLE_ACTIVE: 'multiple_active',
  FULL: 'full',
} as const;
