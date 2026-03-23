import React from 'react';
import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { CreditCardData } from '../../types/cards.types';
import { useGetBalances } from '../../hooks/credit/useGetBalances';
import { SummaryList } from './SummaryList';
import { MovementsList } from './MovementsList';

interface CreditCardEnabledProps {
  card: CreditCardData;
}

const formatCurrency = (amount: number): string => {
  return `$${amount.toLocaleString('es-MX', { minimumFractionDigits: 2 })}`;
};

export const CreditCardEnabled: React.FC<CreditCardEnabledProps> = ({ card }) => {
  const { data: balance, loading, error } = useGetBalances(card.id);

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#1A73E8" />
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.errorCard}>
        <Text style={styles.errorText}>{error}</Text>
      </View>
    );
  }

  if (!balance) return null;

  return (
    <View>
      {/* Balance Card */}
      <View style={styles.walletCard}>
        <Text style={styles.walletLabel}>Disponible</Text>
        <View style={styles.walletAmountContainer}>
          <Text style={styles.walletMainAmount}>{formatCurrency(balance.availableBalance)}</Text>
        </View>
        <Text style={styles.walletLimitText}>
          Tu límite es de <Text style={styles.walletLimitBold}>{formatCurrency(balance.creditLimit)}</Text>
        </Text>

        {balance.hasMovements ? (
          <>
            <View style={styles.walletDivider} />
            <View style={styles.walletDatesRow}>
              <View>
                <Text style={styles.walletDateLabel}>Cierra</Text>
                <Text style={styles.walletDateValue}>{balance.nextCutoffDate}</Text>
              </View>
              <View style={{ alignItems: 'flex-end' }}>
                <Text style={styles.walletDateLabel}>Vence</Text>
                <Text style={styles.walletDateValue}>{balance.paymentDueDate}</Text>
              </View>
            </View>
          </>
        ) : (
          <>
            <View style={styles.walletDivider} />
            <Text style={styles.walletNextCutoff}>
              Próximo cierre: <Text style={styles.walletNextCutoffBold}>{balance.nextCutoffDate}</Text>
            </Text>
          </>
        )}
      </View>

      {/* Summaries - maneja loading/error internamente */}
      {balance.hasSummaries && (
        <SummaryList cardId={card.id} maxItems={1} />
      )}

      {/* Movements - maneja loading/error internamente */}
      {balance.hasMovements && (
        <MovementsList cardId={card.id} maxItems={3} onViewMore={() => { }} />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  loadingContainer: {
    padding: 40,
    alignItems: 'center',
  },
  errorCard: {
    backgroundColor: '#FFF5F5',
    borderRadius: 16,
    padding: 20,
    marginVertical: 8,
  },
  errorText: {
    fontSize: 14,
    color: '#EA4335',
    textAlign: 'center',
  },
  walletCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 24,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 20,
    elevation: 3,
  },
  walletLabel: {
    fontSize: 14,
    color: '#666666',
    marginBottom: 8,
  },
  walletAmountContainer: {
    marginBottom: 16,
  },
  walletMainAmount: {
    fontSize: 32,
    fontWeight: '700',
    color: '#000000',
  },
  walletLimitText: {
    fontSize: 12,
    color: '#666666',
    marginBottom: 16,
  },
  walletLimitBold: {
    fontWeight: '700',
    color: '#000000',
  },
  walletDivider: {
    height: 1,
    backgroundColor: '#F0F0F0',
    marginBottom: 16,
  },
  walletDatesRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  walletDateLabel: {
    fontSize: 12,
    color: '#666666',
    marginBottom: 4,
  },
  walletDateValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#000000',
  },
  walletNextCutoff: {
    fontSize: 13,
    color: '#666666',
  },
  walletNextCutoffBold: {
    fontWeight: '600',
    color: '#1A1A1A',
  },
  noMovementsCard: {
    backgroundColor: '#F5F5F5',
    borderRadius: 16,
    padding: 24,
    marginVertical: 8,
    alignItems: 'center',
  },
  noMovementsTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1A1A1A',
    marginBottom: 8,
  },
  noMovementsSubtitle: {
    fontSize: 13,
    color: '#888888',
    textAlign: 'center',
  },
});
