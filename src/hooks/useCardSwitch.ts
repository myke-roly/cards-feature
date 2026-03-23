import { useState, useMemo } from 'react';
import {
  CardType,
  CardVariant,
  CARD_TYPE_LABELS,
  CreditCardStatus,
  DebitCardStatus,
  AdditionalCardStatus,
  CREDIT_CARD_STATUS_COLORS,
  DEBIT_CARD_STATUS_COLORS,
  ADDITIONAL_CARD_STATUS_COLORS,
} from '../constants/cardTypes';
import {
  CardData,
  CardSummary,
  CreditCardData,
  DebitCardData,
  AdditionalCardData,
  UseCardSwitchReturn,
} from '../types/cards.types';
import { useGetCreditCardData } from './useGetCreditCardData';
import { useDebitCardData } from './useDebitCardData';
import { useAdditionalCardData } from './useAdditionalCardData';

const getLastFourDigits = (cardNumber: string): string => {
  const digits = cardNumber.replace(/\s/g, '');
  return digits.slice(-4);
};

const isCreditEnabled = (status: CreditCardStatus): boolean =>
  status === CreditCardStatus.ENABLED;

const isDebitEnabled = (status: DebitCardStatus): boolean =>
  status === DebitCardStatus.ACTIVE;

const isAdditionalEnabled = (status: AdditionalCardStatus): boolean =>
  status === AdditionalCardStatus.ACTIVE;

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
      const data = creditResult.data as CreditCardData;
      summaries.push({
        type: CardType.CREDIT,
        lastFourDigits: getLastFourDigits(data.cardNumber),
        label: CARD_TYPE_LABELS[CardType.CREDIT],
        color: CREDIT_CARD_STATUS_COLORS[data.status],
        status: data.status,
        isEnabled: isCreditEnabled(data.status),
        variant: data.variant,
        isVirtual: data.variant === CardVariant.VIRTUAL,
      });
    }

    if (debitResult.data) {
      const data = debitResult.data as DebitCardData;
      summaries.push({
        type: CardType.DEBIT,
        lastFourDigits: getLastFourDigits(data.cardNumber),
        label: CARD_TYPE_LABELS[CardType.DEBIT],
        color: DEBIT_CARD_STATUS_COLORS[data.status],
        status: data.status,
        isEnabled: isDebitEnabled(data.status),
        variant: data.variant,
        isVirtual: data.variant === CardVariant.VIRTUAL,
      });
    }

    if (additionalResult.data) {
      const data = additionalResult.data as AdditionalCardData;
      summaries.push({
        type: CardType.ADDITIONAL,
        lastFourDigits: getLastFourDigits(data.cardNumber),
        label: CARD_TYPE_LABELS[CardType.ADDITIONAL],
        color: ADDITIONAL_CARD_STATUS_COLORS[data.status],
        status: data.status,
        isEnabled: isAdditionalEnabled(data.status),
        variant: data.variant,
        isVirtual: false,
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
