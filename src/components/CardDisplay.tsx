import React from 'react';
import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { CardType } from '../constants/cardTypes';
import { CardData, CreditCardState, DebitCardData, AdditionalCardCollection } from '../types/cards.types';
import { CreditCard } from './credit/CreditCard';
import { DebitCard } from './debit/DebitCard';
import { AdditionalCard } from './additional/AdditionalCard';

interface CardDisplayProps {
  activeType: CardType;
  cardData: CardData | CreditCardState | AdditionalCardCollection | null;
  loading: boolean;
  error: string | null;
}

export const CardDisplay: React.FC<CardDisplayProps> = ({ activeType, cardData, loading, error }) => {
  if (loading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#007AFF" />
        <Text style={styles.loadingText}>Cargando información...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.centerContainer}>
        <Text style={styles.errorText}>{error}</Text>
      </View>
    );
  }

  if (!cardData) {
    return (
      <View style={styles.centerContainer}>
        <Text style={styles.emptyText}>No hay datos disponibles</Text>
      </View>
    );
  }

  switch (activeType) {
    case CardType.CREDIT:
      return <CreditCard data={cardData as CreditCardState} />;
    case CardType.DEBIT:
      return <DebitCard data={cardData as DebitCardData} />;
    case CardType.ADDITIONAL:
      return <AdditionalCard data={cardData as AdditionalCardCollection} />;
    default:
      return null;
  }
};

const styles = StyleSheet.create({
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
    minHeight: 200,
  },
  loadingText: {
    marginTop: 12,
    fontSize: 14,
    color: '#888888',
  },
  errorText: {
    fontSize: 14,
    color: '#FF3B30',
    textAlign: 'center',
  },
  emptyText: {
    fontSize: 14,
    color: '#888888',
    textAlign: 'center',
  },
});
