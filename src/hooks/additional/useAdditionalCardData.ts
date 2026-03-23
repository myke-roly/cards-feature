import { useState, useEffect, useMemo } from 'react';
import { AdditionalCardData, AdditionalCardCollection } from '../../types/cards.types';
import { CardType, CardVariant, AdditionalCardStatus, MAX_ADDITIONAL_CARDS } from '../../constants/cardTypes';

const ADDITIONAL_1_ACTIVE: AdditionalCardData = {
  id: 'additional-001',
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

const ADDITIONAL_2_ACTIVE: AdditionalCardData = {
  id: 'additional-002',
  type: CardType.ADDITIONAL,
  variant: CardVariant.PHYSICAL,
  status: AdditionalCardStatus.ACTIVE,
  cardNumber: '**** **** **** 3344',
  holderName: 'CARLOS ALBERTO PEREZ',
  expirationDate: '11/27',
  creditLimit: 10000,
  usedBalance: 1500,
  availableBalance: 8500,
  mainCardHolder: 'JUAN CARLOS PEREZ',
  relationship: 'Hijo',
};

const ADDITIONAL_3_ACTIVE: AdditionalCardData = {
  id: 'additional-003',
  type: CardType.ADDITIONAL,
  variant: CardVariant.PHYSICAL,
  status: AdditionalCardStatus.ACTIVE,
  cardNumber: '**** **** **** 5566',
  holderName: 'ANA LUCIA PEREZ',
  expirationDate: '03/28',
  creditLimit: 8000,
  usedBalance: 0,
  availableBalance: 8000,
  mainCardHolder: 'JUAN CARLOS PEREZ',
  relationship: 'Hija',
};

const ADDITIONAL_PENDING_1: AdditionalCardData = {
  id: 'additional-pending-001',
  type: CardType.ADDITIONAL,
  variant: CardVariant.PHYSICAL,
  status: AdditionalCardStatus.PENDING,
  cardNumber: '**** **** **** 7788',
  holderName: 'PEDRO GONZALEZ',
  expirationDate: '',
  creditLimit: 5000,
  usedBalance: 0,
  availableBalance: 0,
  mainCardHolder: 'JUAN CARLOS PEREZ',
  relationship: 'Hermano',
};

const ADDITIONAL_PENDING_2: AdditionalCardData = {
  id: 'additional-pending-002',
  type: CardType.ADDITIONAL,
  variant: CardVariant.PHYSICAL,
  status: AdditionalCardStatus.PENDING,
  cardNumber: '**** **** **** 9900',
  holderName: 'LUIS MARTINEZ',
  expirationDate: '',
  creditLimit: 5000,
  usedBalance: 0,
  availableBalance: 0,
  mainCardHolder: 'JUAN CARLOS PEREZ',
  relationship: 'Amigo',
};

// Escenarios para testing
const SCENARIOS = {
  EMPTY: [],
  SINGLE_ACTIVE: [ADDITIONAL_1_ACTIVE],
  ACTIVE_WITH_PENDING: [ADDITIONAL_1_ACTIVE, ADDITIONAL_PENDING_1],
  ACTIVE_WITH_MULTIPLE_PENDING: [ADDITIONAL_1_ACTIVE, ADDITIONAL_PENDING_1, ADDITIONAL_PENDING_2],
  TWO_ACTIVE: [ADDITIONAL_1_ACTIVE, ADDITIONAL_2_ACTIVE],
  THREE_ACTIVE: [ADDITIONAL_1_ACTIVE, ADDITIONAL_2_ACTIVE, ADDITIONAL_3_ACTIVE],
};

type ScenarioKey = keyof typeof SCENARIOS;

// Cambiar este valor para testing: 'EMPTY' | 'SINGLE_ACTIVE' | 'ACTIVE_WITH_PENDING' | 'TWO_ACTIVE' | 'THREE_ACTIVE'
const CURRENT_SCENARIO: ScenarioKey = 'ACTIVE_WITH_PENDING';

interface UseAdditionalCardDataReturn {
  data: AdditionalCardCollection;
  loading: boolean;
  error: string | null;
  refetch: () => void;
}

export const useAdditionalCardData = (): UseAdditionalCardDataReturn => {
  const [cards, setCards] = useState<AdditionalCardData[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = () => {
    setLoading(true);
    setError(null);

    setTimeout(() => {
      setCards(SCENARIOS[CURRENT_SCENARIO]);
      setLoading(false);
    }, 700);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const collection: AdditionalCardCollection = useMemo(() => {
    const activeCount = cards.filter(c => c.status === AdditionalCardStatus.ACTIVE).length;
    const pendingCount = cards.filter(c => c.status === AdditionalCardStatus.PENDING).length;

    return {
      cards,
      activeCount,
      pendingCount,
      totalCount: cards.length,
      canRequestMore: cards.length < MAX_ADDITIONAL_CARDS,
    };
  }, [cards]);

  return { data: collection, loading, error, refetch: fetchData };
};
