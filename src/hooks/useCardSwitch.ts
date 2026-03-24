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
  CreditCardStatus as BackendCreditCardStatus,
  CreditCardProductType,
  PRODUCT_TYPE_COLORS,
  PRODUCT_TYPE_STATUS_COLORS,
} from '../constants';
import {
  CardSummary,
  CreditCardState,
  DebitCardData,
  AdditionalCardCollection,
  UseCardSwitchReturn,
} from '../types/cards.types';
import { useGetCreditCardData } from './credit/useGetCreditCardData';
import { useDebitCardData } from './debit/useDebitCardData';
import { useAdditionalCardData } from './additional/useAdditionalCardData';

const getLastFourDigits = (cardNumber: string): string => {
  const digits = cardNumber.replace(/\s/g, '');
  return digits.slice(-4);
};

const getCreditCardStatus = (creditState: CreditCardState): CreditCardStatus => {
  if (creditState.physicalCard) return creditState.physicalCard.status;
  if (creditState.virtualCard) return creditState.virtualCard.status;
  return CreditCardStatus.CANCELLED;
};

const getCreditCardNumber = (creditState: CreditCardState): string => {
  if (creditState.physicalCard) return creditState.physicalCard.cardNumber;
  if (creditState.virtualCard) return creditState.virtualCard.cardNumber;
  return '';
};

const getCreditCardVariant = (creditState: CreditCardState): CardVariant => {
  if (creditState.physicalCard) return CardVariant.PHYSICAL;
  if (creditState.virtualCard) return CardVariant.VIRTUAL;
  return CardVariant.VIRTUAL;
};

const isCreditEnabled = (creditState: CreditCardState): boolean => {
  return creditState.virtualCard?.status === CreditCardStatus.ENABLED ||
    creditState.physicalCard?.status === CreditCardStatus.ENABLED;
};

const isDebitEnabled = (status: DebitCardStatus): boolean =>
  status === DebitCardStatus.ACTIVE;

const getCreditProductType = (creditState: CreditCardState, productType?: CreditCardProductType): CreditCardProductType => {
  return productType || CreditCardProductType.CLASSIC;
};

type SwitchableData = CreditCardState | DebitCardData | AdditionalCardCollection | null;

export const useCardSwitch = (): UseCardSwitchReturn => {
  const [activeType, setActiveType] = useState<CardType>(CardType.CREDIT);

  const creditResult = useGetCreditCardData();
  const debitResult = useDebitCardData();
  const additionalResult = useAdditionalCardData();

  const { cardData, loading, error } = useMemo((): {
    cardData: SwitchableData;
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

    // Credit summary
    if (creditResult.data) {
      const creditState = creditResult.data as CreditCardState;
      const hasCard = creditState.virtualCard || creditState.physicalCard;
      if (hasCard) {
        const status = getCreditCardStatus(creditState);
        const productType = getCreditProductType(creditState, creditResult.productType);
        summaries.push({
          type: CardType.CREDIT,
          lastFourDigits: getLastFourDigits(getCreditCardNumber(creditState)),
          label: CARD_TYPE_LABELS[CardType.CREDIT],
          color: creditResult.statusColor,
          status: status,
          isEnabled: isCreditEnabled(creditState),
          variant: getCreditCardVariant(creditState),
          isVirtual: !creditState.physicalCard && !!creditState.virtualCard,
          productType,
          gradientColors: creditResult.gradientColors,
        });
      }
    }

    // Debit summary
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

    // Additional summary
    if (additionalResult.data) {
      const collection = additionalResult.data as AdditionalCardCollection;
      const hasActiveCard = collection.activeCount > 0;
      const hasPendingCard = collection.pendingCount > 0;

      let status = AdditionalCardStatus.CANCELLED;
      if (hasActiveCard) status = AdditionalCardStatus.ACTIVE;
      else if (hasPendingCard) status = AdditionalCardStatus.PENDING;

      const label = collection.totalCount > 0
        ? `${CARD_TYPE_LABELS[CardType.ADDITIONAL]} (${collection.activeCount})`
        : CARD_TYPE_LABELS[CardType.ADDITIONAL];

      summaries.push({
        type: CardType.ADDITIONAL,
        lastFourDigits: collection.cards[0]?.cardNumber
          ? getLastFourDigits(collection.cards[0].cardNumber)
          : '',
        label,
        color: ADDITIONAL_CARD_STATUS_COLORS[status],
        status,
        isEnabled: hasActiveCard,
        variant: CardVariant.PHYSICAL,
        isVirtual: false,
        additionalCount: collection.activeCount,
      });
    }

    return summaries;
  }, [creditResult.data, debitResult.data, additionalResult.data]);

  const activeGradientColors = useMemo((): [string, string] => {
    const activeSummary = cardSummaries.find(s => s.type === activeType);
    if (activeSummary?.gradientColors) {
      return activeSummary.gradientColors;
    }
    // Use hook's gradient colors for credit
    if (activeType === CardType.CREDIT) {
      return creditResult.gradientColors;
    }
    // Default colors by card type
    switch (activeType) {
      case CardType.DEBIT:
        return ['#34A853', '#5CB85C'];
      case CardType.ADDITIONAL:
        return ['#EA4335', '#F06292'];
      default:
        return ['#1A73E8', '#4A90D9'];
    }
  }, [cardSummaries, activeType, creditResult.gradientColors]);

  const activeStatusColor = useMemo((): string => {
    const activeSummary = cardSummaries.find(s => s.type === activeType);
    if (activeSummary?.color) {
      return activeSummary.color;
    }
    return activeGradientColors[0];
  }, [cardSummaries, activeType, activeGradientColors]);

  return {
    activeType,
    setActiveType,
    cardData,
    loading,
    error,
    cardSummaries,
    activeGradientColors,
    activeStatusColor,
  };
};
