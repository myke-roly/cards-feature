import { useState, useEffect, useMemo } from 'react';
import { CreditCardData, CreditCardState } from '../../types/cards.types';
import { CardType, CardVariant, CreditCardStatus } from '../../constants/cardTypes';
import { BackendCreditCardStatus, CreditCardProductType, PRODUCT_TYPE_COLORS, PRODUCT_TYPE_STATUS_COLORS } from '../../constants';
import { CREDIT_CARD_MOCKS } from '../../mocks/creditCard.mocks';
import { CreditCardAccountResponse, CreditCard } from '../../types/credit/creditCardBackend.types';

// Map backend status to frontend status
const mapStatus = (backendStatus: BackendCreditCardStatus): CreditCardStatus => {
  switch (backendStatus) {
    case BackendCreditCardStatus.ACTIVE:
      return CreditCardStatus.ENABLED;
    case BackendCreditCardStatus.PENDING:
      return CreditCardStatus.ACCEPTED;
    case BackendCreditCardStatus.BLOCKED:
    case BackendCreditCardStatus.CANCELLED:
    case BackendCreditCardStatus.EXPIRED:
      return CreditCardStatus.CANCELLED;
    default:
      return CreditCardStatus.CANCELLED;
  }
};

// Map backend card to frontend CreditCardData
const mapToCreditCardData = (card: CreditCard, mock: CreditCardAccountResponse): CreditCardData => {
  return {
    id: card.id,
    type: CardType.CREDIT,
    variant: card.isVirtual ? CardVariant.VIRTUAL : CardVariant.PHYSICAL,
    status: mapStatus(card.status),
    cardNumber: card.cardNumber,
    holderName: card.displayName,
    expirationDate: card.expirationDate,
    creditLimit: parseFloat(mock.creditLimit) || 50000,
    usedBalance: 0,
    availableBalance: parseFloat(mock.creditLimit) || 50000,
    cutoffDate: mock.currentStatement?.closingDate || '',
    minimumPayment: 0,
    totalPayment: 0,
  };
};

// Build CreditCardState from mock response
const buildCreditCardState = (mock: CreditCardAccountResponse): CreditCardState => {
  const virtualCard = mock.cards.find((c: CreditCard) => c.isVirtual);
  const physicalCard = mock.cards.find((c: CreditCard) => !c.isVirtual);

  return {
    virtualCard: virtualCard ? mapToCreditCardData(virtualCard, mock) : null,
    physicalCard: physicalCard ? mapToCreditCardData(physicalCard, mock) : null,
  };
};

// Escenarios para testing
type ScenarioKey = keyof typeof CREDIT_CARD_MOCKS;

// Cambiar este valor para testing
const CURRENT_SCENARIO: ScenarioKey = 'VIRTUAL_ACTIVE_PHYSICAL_PENDING';

interface UseGetCreditCardDataReturn {
  data: CreditCardState;
  productType: CreditCardProductType;
  gradientColors: [string, string];
  statusColor: string;
  loading: boolean;
  error: string | null;
  refetch: () => void;
}

export const useGetCreditCardData = (): UseGetCreditCardDataReturn => {
  const [data, setData] = useState<CreditCardState>({
    virtualCard: null,
    physicalCard: null,
  });
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const mock = CREDIT_CARD_MOCKS[CURRENT_SCENARIO];

  const productType = useMemo(() => {
    return mock.productType as CreditCardProductType || CreditCardProductType.CLASSIC;
  }, [mock]);

  const gradientColors = useMemo((): [string, string] => {
    return PRODUCT_TYPE_COLORS[productType] || PRODUCT_TYPE_COLORS[CreditCardProductType.CLASSIC];
  }, [productType]);

  const statusColor = useMemo(() => {
    return PRODUCT_TYPE_STATUS_COLORS[productType] || PRODUCT_TYPE_STATUS_COLORS[CreditCardProductType.CLASSIC];
  }, [productType]);

  const fetchData = () => {
    setLoading(true);
    setError(null);

    setTimeout(() => {
      setData(buildCreditCardState(mock));
      setLoading(false);
    }, 800);
  };

  useEffect(() => {
    fetchData();
  }, []);

  return { data, productType, gradientColors, statusColor, loading, error, refetch: fetchData };
};
