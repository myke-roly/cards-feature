export enum CreditCardStatus {
  ENABLED = 'enabled',
  ACCEPTED = 'accepted',
  CANCELLED = 'cancelled',
}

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

export const CREDIT_CARD_COLOR = '#1A73E8';

export const CREDIT_CARD_SCENARIOS = {
  VIRTUAL_ONLY: 'virtual_only',
  PHYSICAL_ONLY: 'physical_only',
  BOTH: 'both',
  VIRTUAL_ENABLED_PHYSICAL_PENDING: 'virtual_enabled_physical_pending',
} as const;
