import { useState, useEffect } from 'react';
import { Movement, MovementType, UseGetMovementsReturn } from '../../types/cards.types';

const EMPTY_MOVEMENTS: Movement[] = [];

const SINGLE_MOVEMENT: Movement[] = [
  {
    id: 'mov-001',
    cardId: 'credit-virtual-001',
    type: MovementType.PURCHASE,
    description: 'Compra en tienda',
    amount: 1500,
    date: '2026-01-10',
    merchant: {
      name: 'Amazon',
      category: 'Compras online',
    },
  },
];

const MULTIPLE_MOVEMENTS: Movement[] = [
  {
    id: 'mov-006',
    cardId: 'credit-virtual-001',
    type: MovementType.PURCHASE,
    description: 'Suscripción mensual',
    amount: 299,
    date: '2026-02-01',
    merchant: {
      name: 'Netflix',
      category: 'Entretenimiento',
    },
  },
  {
    id: 'mov-005',
    cardId: 'credit-virtual-001',
    type: MovementType.PURCHASE,
    description: 'Compra en supermercado',
    amount: 2450,
    date: '2026-01-28',
    merchant: {
      name: 'Walmart',
      category: 'Supermercado',
    },
  },
  {
    id: 'mov-004',
    cardId: 'credit-virtual-001',
    type: MovementType.PAYMENT,
    description: 'Pago de tarjeta',
    amount: 5000,
    date: '2026-01-25',
  },
  {
    id: 'mov-003',
    cardId: 'credit-virtual-001',
    type: MovementType.PURCHASE,
    description: 'Compra en línea',
    amount: 3500,
    date: '2026-01-20',
    installments: {
      current: 1,
      total: 3,
    },
    merchant: {
      name: 'Mercado Libre',
      category: 'Compras online',
    },
  },
  {
    id: 'mov-002',
    cardId: 'credit-virtual-001',
    type: MovementType.REFUND,
    description: 'Reembolso por devolución',
    amount: 800,
    date: '2026-01-18',
    merchant: {
      name: 'Liverpool',
      category: 'Tienda departamental',
    },
  },
  {
    id: 'mov-001',
    cardId: 'credit-virtual-001',
    type: MovementType.PURCHASE,
    description: 'Compra en restaurante',
    amount: 1250,
    date: '2026-01-15',
    merchant: {
      name: 'Restaurant El Fogón',
      category: 'Restaurantes',
    },
  },
];

// Cambiar para testing: 'EMPTY' | 'SINGLE' | 'MULTIPLE'
const CURRENT_SCENARIO = 'MULTIPLE';

const SCENARIOS = {
  EMPTY: EMPTY_MOVEMENTS,
  SINGLE: SINGLE_MOVEMENT,
  MULTIPLE: MULTIPLE_MOVEMENTS,
};

export const useGetMovements = (cardId: string): UseGetMovementsReturn => {
  const [data, setData] = useState<Movement[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = () => {
    setLoading(true);
    setError(null);

    setTimeout(() => {
      setData(SCENARIOS[CURRENT_SCENARIO]);
      setLoading(false);
    }, 700);
  };

  useEffect(() => {
    fetchData();
  }, [cardId]);

  return { data, loading, error, refetch: fetchData };
};
