export enum DebitCardStatus {
  ACTIVE = 'active',
  BLOCKED = 'blocked',
  EXPIRED = 'expired',
}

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

export const DEBIT_CARD_COLOR = '#34A853';
