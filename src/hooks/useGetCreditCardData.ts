import { useState, useEffect } from 'react';
import { CreditCardData } from '../types/cards.types';
import { CardType, CardVariant, CreditCardStatus } from '../constants/cardTypes';

const FAKE_ENABLED_DATA: CreditCardData = {
  type: CardType.CREDIT,
  variant: CardVariant.VIRTUAL,
  status: CreditCardStatus.ENABLED,
  cardNumber: '**** **** **** 4532',
  holderName: 'JUAN CARLOS PEREZ',
  expirationDate: '12/28',
  creditLimit: 50000,
  usedBalance: 18500,
  availableBalance: 31500,
  cutoffDate: '15/01/2026',
  minimumPayment: 925,
  totalPayment: 18500,
};

const FAKE_ACCEPTED_DATA: CreditCardData = {
  type: CardType.CREDIT,
  variant: CardVariant.PHYSICAL,
  status: CreditCardStatus.ACCEPTED,
  cardNumber: '**** **** **** 8821',
  holderName: 'JUAN CARLOS PEREZ',
  expirationDate: '03/29',
  creditLimit: 35000,
  usedBalance: 0,
  availableBalance: 35000,
  cutoffDate: '',
  minimumPayment: 0,
  totalPayment: 0,
};

const FAKE_CANCELLED_DATA: CreditCardData = {
  type: CardType.CREDIT,
  variant: CardVariant.PHYSICAL,
  status: CreditCardStatus.CANCELLED,
  cardNumber: '**** **** **** 3367',
  holderName: 'JUAN CARLOS PEREZ',
  expirationDate: '08/24',
  creditLimit: 25000,
  usedBalance: 0,
  availableBalance: 0,
  cutoffDate: '',
  minimumPayment: 0,
  totalPayment: 0,
};

// Cambiar este valor para testing: CreditCardStatus.ENABLED | ACCEPTED | CANCELLED
const CURRENT_STATUS = CreditCardStatus.ENABLED;

const getDataByStatus = (status: CreditCardStatus): CreditCardData => {
  switch (status) {
    case CreditCardStatus.ENABLED:
      return FAKE_ENABLED_DATA;
    case CreditCardStatus.ACCEPTED:
      return FAKE_ACCEPTED_DATA;
    case CreditCardStatus.CANCELLED:
      return FAKE_CANCELLED_DATA;
    default:
      return FAKE_ENABLED_DATA;
  }
};

interface UseGetCreditCardDataReturn {
  data: CreditCardData | null;
  loading: boolean;
  error: string | null;
  refetch: () => void;
}

export const useGetCreditCardData = (): UseGetCreditCardDataReturn => {
  const [data, setData] = useState<CreditCardData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = () => {
    setLoading(true);
    setError(null);

    setTimeout(() => {
      setData(getDataByStatus(CURRENT_STATUS));
      setLoading(false);
    }, 800);
  };

  useEffect(() => {
    fetchData();
  }, []);

  return { data, loading, error, refetch: fetchData };
};
