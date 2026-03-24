import {
  CreditCardPartnerType,
  BackendCreditCardStatus,
  BackendCreditCardType,
  CreditCardBrand,
  CreditCardProductType,
  CreditCardPaymentType,
  CreditCardDebitPaymentType,
} from '../constants';
import { CreditCardAccountResponse, CreditCard } from '../types/credit/creditCardBackend.types';

// Tarjeta virtual activa
const VIRTUAL_ACTIVE: CreditCard = {
  id: 'card-virtual-001',
  cardHolderId: 'holder-001',
  accountId: 'account-001',
  partnerType: CreditCardPartnerType.VISA,
  cardMonthDuration: '36',
  cardNumber: '**** **** **** 4532',
  chipBrand: 'visa',
  displayName: 'Crédito Virtual',
  expirationDate: '12/28',
  status: BackendCreditCardStatus.ACTIVE,
  createdAt: '2025-01-15T10:00:00Z',
  updatedAt: '2025-01-15T10:00:00Z',
  corporateCard: false,
  isVirtual: true,
};

// Tarjeta física activa
const PHYSICAL_ACTIVE: CreditCard = {
  id: 'card-physical-001',
  cardHolderId: 'holder-001',
  accountId: 'account-001',
  partnerType: CreditCardPartnerType.VISA,
  cardMonthDuration: '36',
  cardNumber: '**** **** **** 7788',
  chipBrand: 'visa',
  displayName: 'Crédito Física',
  expirationDate: '06/29',
  status: BackendCreditCardStatus.ACTIVE,
  createdAt: '2025-01-15T10:00:00Z',
  updatedAt: '2025-01-15T10:00:00Z',
  corporateCard: false,
  isVirtual: false,
};

// Tarjeta física pendiente
const PHYSICAL_PENDING: CreditCard = {
  id: 'card-physical-002',
  cardHolderId: 'holder-001',
  accountId: 'account-001',
  partnerType: CreditCardPartnerType.VISA,
  cardMonthDuration: '36',
  cardNumber: '**** **** **** 9900',
  chipBrand: 'visa',
  displayName: 'Crédito Física',
  expirationDate: '',
  status: BackendCreditCardStatus.PENDING,
  createdAt: '2025-02-01T10:00:00Z',
  updatedAt: '2025-02-01T10:00:00Z',
  corporateCard: false,
  isVirtual: false,
};

// Tarjeta bloqueada
const CARD_BLOCKED: CreditCard = {
  id: 'card-003',
  cardHolderId: 'holder-001',
  accountId: 'account-001',
  partnerType: CreditCardPartnerType.MASTERCARD,
  cardMonthDuration: '36',
  cardNumber: '**** **** **** 1122',
  chipBrand: 'mastercard',
  displayName: 'Crédito Bloqueada',
  expirationDate: '03/27',
  status: BackendCreditCardStatus.BLOCKED,
  createdAt: '2024-06-01T10:00:00Z',
  updatedAt: '2025-03-01T10:00:00Z',
  corporateCard: false,
  isVirtual: false,
};

// Tarjeta cancelada
const CARD_CANCELLED: CreditCard = {
  id: 'card-004',
  cardHolderId: 'holder-001',
  accountId: 'account-001',
  partnerType: CreditCardPartnerType.VISA,
  cardMonthDuration: '36',
  cardNumber: '**** **** **** 3344',
  chipBrand: 'visa',
  displayName: 'Crédito Cancelada',
  expirationDate: '08/24',
  status: BackendCreditCardStatus.CANCELLED,
  createdAt: '2023-01-01T10:00:00Z',
  updatedAt: '2024-12-01T10:00:00Z',
  corporateCard: false,
  isVirtual: false,
};

// Tarjeta vencida
const CARD_EXPIRED: CreditCard = {
  id: 'card-005',
  cardHolderId: 'holder-001',
  accountId: 'account-001',
  partnerType: CreditCardPartnerType.AMEX,
  cardMonthDuration: '36',
  cardNumber: '**** **** **** 5566',
  chipBrand: 'amex',
  displayName: 'Crédito Vencida',
  expirationDate: '01/25',
  status: BackendCreditCardStatus.EXPIRED,
  createdAt: '2022-01-01T10:00:00Z',
  updatedAt: '2025-01-31T10:00:00Z',
  corporateCard: false,
  isVirtual: false,
};

// Adicionales activas
const ADDITIONAL_ACTIVE_1: CreditCard = {
  id: 'additional-001',
  cardHolderId: 'holder-002',
  accountId: 'account-001',
  partnerType: CreditCardPartnerType.VISA,
  cardMonthDuration: '36',
  cardNumber: '**** **** **** 2156',
  chipBrand: 'visa',
  displayName: 'Adicional María',
  expirationDate: '09/27',
  status: BackendCreditCardStatus.ACTIVE,
  createdAt: '2025-01-20T10:00:00Z',
  updatedAt: '2025-01-20T10:00:00Z',
  corporateCard: false,
  isVirtual: false,
};

const ADDITIONAL_ACTIVE_2: CreditCard = {
  id: 'additional-002',
  cardHolderId: 'holder-003',
  accountId: 'account-001',
  partnerType: CreditCardPartnerType.VISA,
  cardMonthDuration: '36',
  cardNumber: '**** **** **** 3344',
  chipBrand: 'visa',
  displayName: 'Adicional Carlos',
  expirationDate: '11/27',
  status: BackendCreditCardStatus.ACTIVE,
  createdAt: '2025-02-01T10:00:00Z',
  updatedAt: '2025-02-01T10:00:00Z',
  corporateCard: false,
  isVirtual: false,
};

const ADDITIONAL_ACTIVE_3: CreditCard = {
  id: 'additional-003',
  cardHolderId: 'holder-004',
  accountId: 'account-001',
  partnerType: CreditCardPartnerType.VISA,
  cardMonthDuration: '36',
  cardNumber: '**** **** **** 5566',
  chipBrand: 'visa',
  displayName: 'Adicional Ana',
  expirationDate: '03/28',
  status: BackendCreditCardStatus.ACTIVE,
  createdAt: '2025-03-01T10:00:00Z',
  updatedAt: '2025-03-01T10:00:00Z',
  corporateCard: false,
  isVirtual: false,
};

// Adicional pendiente
const ADDITIONAL_PENDING: CreditCard = {
  id: 'additional-004',
  cardHolderId: 'holder-005',
  accountId: 'account-001',
  partnerType: CreditCardPartnerType.VISA,
  cardMonthDuration: '36',
  cardNumber: '**** **** **** 7788',
  chipBrand: 'visa',
  displayName: 'Adicional Pedro',
  expirationDate: '',
  status: BackendCreditCardStatus.PENDING,
  createdAt: '2025-03-10T10:00:00Z',
  updatedAt: '2025-03-10T10:00:00Z',
  corporateCard: false,
  isVirtual: false,
};

// Account base
const BASE_ACCOUNT = {
  id: 'account-001',
  accountNumber: '**** **** **** 1234',
  partnerType: CreditCardPartnerType.VISA,
  productTypeLabel: BackendCreditCardType.CREDIT,
  brand: CreditCardBrand.VISA,
  productType: CreditCardProductType.GOLD,
  status: BackendCreditCardStatus.ACTIVE,
  creditLimit: '50000',
  buyLimitKey: 'daily',
  buyLimitValue: 50000,
  createdAt: '2025-01-01T10:00:00Z',
  updatedAt: '2025-01-01T10:00:00Z',
  payment: {
    id: 'payment-001',
    paymentAccount: 'Cuenta Nómina',
    accountId: 'account-001',
    paymentType: CreditCardPaymentType.AUTOMATIC,
    paymentDebit: CreditCardDebitPaymentType.TOTAL,
    paymentBranchOffice: '001',
    cbu: '**** **** **** 5678',
  },
  currentStatement: {
    closingDate: '15/01/2026',
    dueDate: '01/02/2026',
  },
  nextStatement: {
    closingDate: '15/02/2026',
    dueDate: '01/03/2026',
  },
};

// ===== MOCKS POR CASUÍSTICA =====

// 1. Solo virtual activa
export const MOCK_VIRTUAL_ONLY: CreditCardAccountResponse = {
  ...BASE_ACCOUNT,
  cards: [VIRTUAL_ACTIVE],
  additionals: [],
};

// 2. Solo física activa
export const MOCK_PHYSICAL_ONLY: CreditCardAccountResponse = {
  ...BASE_ACCOUNT,
  cards: [PHYSICAL_ACTIVE],
  additionals: [],
};

// 3. Virtual activa + Física pendiente
export const MOCK_VIRTUAL_ACTIVE_PHYSICAL_PENDING: CreditCardAccountResponse = {
  ...BASE_ACCOUNT,
  cards: [VIRTUAL_ACTIVE, PHYSICAL_PENDING],
  additionals: [],
};

// 4. Ambas activas (virtual + física)
export const MOCK_BOTH_ACTIVE: CreditCardAccountResponse = {
  ...BASE_ACCOUNT,
  cards: [VIRTUAL_ACTIVE, PHYSICAL_ACTIVE],
  additionals: [],
};

// 5. Tarjeta bloqueada
export const MOCK_BLOCKED: CreditCardAccountResponse = {
  ...BASE_ACCOUNT,
  status: BackendCreditCardStatus.BLOCKED,
  cards: [CARD_BLOCKED],
  additionals: [],
};

// 6. Tarjeta cancelada
export const MOCK_CANCELLED: CreditCardAccountResponse = {
  ...BASE_ACCOUNT,
  status: BackendCreditCardStatus.CANCELLED,
  cards: [CARD_CANCELLED],
  additionals: [],
};

// 7. Tarjeta vencida
export const MOCK_EXPIRED: CreditCardAccountResponse = {
  ...BASE_ACCOUNT,
  status: BackendCreditCardStatus.EXPIRED,
  cards: [CARD_EXPIRED],
  additionals: [],
};

// 8. Sin adicionales
export const MOCK_NO_ADDITIONALS: CreditCardAccountResponse = {
  ...BASE_ACCOUNT,
  cards: [VIRTUAL_ACTIVE],
  additionals: [],
};

// 9. 1 adicional activa
export const MOCK_ONE_ADDITIONAL: CreditCardAccountResponse = {
  ...BASE_ACCOUNT,
  cards: [VIRTUAL_ACTIVE],
  additionals: [ADDITIONAL_ACTIVE_1],
};

// 10. 1 activa + 1 pendiente
export const MOCK_ADDITIONAL_ACTIVE_PENDING: CreditCardAccountResponse = {
  ...BASE_ACCOUNT,
  cards: [VIRTUAL_ACTIVE],
  additionals: [ADDITIONAL_ACTIVE_1, ADDITIONAL_PENDING],
};

// 11. 2 adicionales activas
export const MOCK_TWO_ADDITIONALS: CreditCardAccountResponse = {
  ...BASE_ACCOUNT,
  cards: [VIRTUAL_ACTIVE],
  additionals: [ADDITIONAL_ACTIVE_1, ADDITIONAL_ACTIVE_2],
};

// 12. 3 adicionales activas (límite)
export const MOCK_THREE_ADDITIONALS: CreditCardAccountResponse = {
  ...BASE_ACCOUNT,
  cards: [VIRTUAL_ACTIVE],
  additionals: [ADDITIONAL_ACTIVE_1, ADDITIONAL_ACTIVE_2, ADDITIONAL_ACTIVE_3],
};

// 13. Caso completo (virtual + física + adicionales)
export const MOCK_FULL: CreditCardAccountResponse = {
  ...BASE_ACCOUNT,
  cards: [VIRTUAL_ACTIVE, PHYSICAL_ACTIVE],
  additionals: [ADDITIONAL_ACTIVE_1, ADDITIONAL_ACTIVE_2, ADDITIONAL_PENDING],
};

// Mapa de escenarios para testing
export const CREDIT_CARD_MOCKS = {
  VIRTUAL_ONLY: MOCK_VIRTUAL_ONLY,
  PHYSICAL_ONLY: MOCK_PHYSICAL_ONLY,
  VIRTUAL_ACTIVE_PHYSICAL_PENDING: MOCK_VIRTUAL_ACTIVE_PHYSICAL_PENDING,
  BOTH_ACTIVE: MOCK_BOTH_ACTIVE,
  BLOCKED: MOCK_BLOCKED,
  CANCELLED: MOCK_CANCELLED,
  EXPIRED: MOCK_EXPIRED,
  NO_ADDITIONALS: MOCK_NO_ADDITIONALS,
  ONE_ADDITIONAL: MOCK_ONE_ADDITIONAL,
  ADDITIONAL_ACTIVE_PENDING: MOCK_ADDITIONAL_ACTIVE_PENDING,
  TWO_ADDITIONALS: MOCK_TWO_ADDITIONALS,
  THREE_ADDITIONALS: MOCK_THREE_ADDITIONALS,
  FULL: MOCK_FULL,
};
