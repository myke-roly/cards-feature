export enum AdditionalCardStatus {
  ACTIVE = 'active',
  PENDING = 'pending',
  CANCELLED = 'cancelled',
}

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

export const ADDITIONAL_CARD_COLOR = '#EA4335';

export const MAX_ADDITIONAL_CARDS = 3;

export const ADDITIONAL_CARD_SCENARIOS = {
  EMPTY: 'empty',
  SINGLE_ACTIVE: 'single_active',
  ACTIVE_WITH_PENDING: 'active_with_pending',
  ACTIVE_WITH_MULTIPLE_PENDING: 'active_with_multiple_pending',
  TWO_ACTIVE: 'two_active',
  THREE_ACTIVE: 'three_active',
} as const;
