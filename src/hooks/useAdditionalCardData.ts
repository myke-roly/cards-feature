import { useState, useEffect } from 'react';
import { AdditionalCardData } from '../types/cards.types';
import { CardType, CardVariant, AdditionalCardStatus } from '../constants/cardTypes';

const FAKE_ADDITIONAL_DATA: AdditionalCardData = {
  type: CardType.ADDITIONAL,
  variant: CardVariant.PHYSICAL,
  status: AdditionalCardStatus.ACTIVE,
  cardNumber: '**** **** **** 2156',
  holderName: 'MARIA ELENA PEREZ',
  expirationDate: '09/27',
  creditLimit: 15000,
  usedBalance: 3200,
  availableBalance: 11800,
  mainCardHolder: 'JUAN CARLOS PEREZ',
  relationship: 'Esposa',
};

interface UseAdditionalCardDataReturn {
  data: AdditionalCardData | null;
  loading: boolean;
  error: string | null;
  refetch: () => void;
}

export const useAdditionalCardData = (): UseAdditionalCardDataReturn => {
  const [data, setData] = useState<AdditionalCardData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = () => {
    setLoading(true);
    setError(null);

    setTimeout(() => {
      setData(FAKE_ADDITIONAL_DATA);
      setLoading(false);
    }, 700);
  };

  useEffect(() => {
    fetchData();
  }, []);

  return { data, loading, error, refetch: fetchData };
};
