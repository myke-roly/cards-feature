import { useState, useMemo } from 'react';
import { CardType, CARD_TYPE_LABELS, CARD_TYPE_COLORS, CREDIT_CARD_STATUS_COLORS } from '../constants/cardTypes';
import { CardData, CardSummary, CreditCardData, UseCardSwitchReturn } from '../types/cards.types';
import { useGetCreditCardData } from './useGetCreditCardData';
import { useDebitCardData } from './useDebitCardData';
import { useAdditionalCardData } from './useAdditionalCardData';

const getLastFourDigits = (cardNumber: string): string => {
  const digits = cardNumber.replace(/\s/g, '');
  return digits.slice(-4);
};

export const useCardSwitch = (): UseCardSwitchReturn => {
  const [activeType, setActiveType] = useState<CardType>(CardType.CREDIT);

  const creditResult = useGetCreditCardData();
  const debitResult = useDebitCardData();
  const additionalResult = useAdditionalCardData();

  const { cardData, loading, error } = useMemo((): {
    cardData: CardData | null;
    loading: boolean;
    error: string | null;
  } => {
    switch (activeType) {
      case CardType.CREDIT:
        return {
          cardData: creditResult.data,
          loading: creditResult.loading,
          error: creditResult.error,
        };
      case CardType.DEBIT:
        return {
          cardData: debitResult.data,
          loading: debitResult.loading,
          error: debitResult.error,
        };
      case CardType.ADDITIONAL:
        return {
          cardData: additionalResult.data,
          loading: additionalResult.loading,
          error: additionalResult.error,
        };
      default:
        return { cardData: null, loading: false, error: null };
    }
  }, [activeType, creditResult, debitResult, additionalResult]);

  const cardSummaries: CardSummary[] = useMemo(() => {
    const summaries: CardSummary[] = [];

    if (creditResult.data) {
      const creditData = creditResult.data as CreditCardData;
      summaries.push({
        type: CardType.CREDIT,
        lastFourDigits: getLastFourDigits(creditData.cardNumber),
        label: CARD_TYPE_LABELS[CardType.CREDIT],
        color: CREDIT_CARD_STATUS_COLORS[creditData.status],
        creditCardStatus: creditData.status,
      });
    }

    if (debitResult.data) {
      summaries.push({
        type: CardType.DEBIT,
        lastFourDigits: getLastFourDigits(debitResult.data.cardNumber),
        label: CARD_TYPE_LABELS[CardType.DEBIT],
        color: CARD_TYPE_COLORS[CardType.DEBIT],
      });
    }

    if (additionalResult.data) {
      summaries.push({
        type: CardType.ADDITIONAL,
        lastFourDigits: getLastFourDigits(additionalResult.data.cardNumber),
        label: CARD_TYPE_LABELS[CardType.ADDITIONAL],
        color: CARD_TYPE_COLORS[CardType.ADDITIONAL],
      });
    }

    return summaries;
  }, [creditResult.data, debitResult.data, additionalResult.data]);

  return {
    activeType,
    setActiveType,
    cardData,
    loading,
    error,
    cardSummaries,
  };
};
