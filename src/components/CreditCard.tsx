import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { CreditCardData } from '../types/cards.types';

interface CreditCardProps {
  data: CreditCardData;
}

const formatCurrency = (amount: number): string => {
  return `$${amount.toLocaleString('es-MX', { minimumFractionDigits: 2 })}`;
};

export const CreditCard: React.FC<CreditCardProps> = ({ data }) => {
  const usedPercentage = (data.usedBalance / data.creditLimit) * 100;

  return (
    <View style={styles.card}>
      <View style={styles.cardHeader}>
        <Text style={styles.cardType}>Tarjeta de Crédito</Text>
        <Text style={styles.cardNumber}>{data.cardNumber}</Text>
      </View>

      <Text style={styles.holderName}>{data.holderName}</Text>

      <View style={styles.balanceSection}>
        <View style={styles.balanceRow}>
          <Text style={styles.balanceLabel}>Disponible</Text>
          <Text style={styles.balanceValue}>{formatCurrency(data.availableBalance)}</Text>
        </View>
        <View style={styles.progressBar}>
          <View style={[styles.progressFill, { width: `${usedPercentage}%` }]} />
        </View>
        <View style={styles.balanceRow}>
          <Text style={styles.balanceLabel}>Usado {formatCurrency(data.usedBalance)}</Text>
          <Text style={styles.balanceLabel}>Límite {formatCurrency(data.creditLimit)}</Text>
        </View>
      </View>

      <View style={styles.detailsSection}>
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Fecha de corte</Text>
          <Text style={styles.detailValue}>{data.cutoffDate}</Text>
        </View>
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Pago mínimo</Text>
          <Text style={styles.detailValue}>{formatCurrency(data.minimumPayment)}</Text>
        </View>
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Pago total</Text>
          <Text style={[styles.detailValue, styles.totalPayment]}>
            {formatCurrency(data.totalPayment)}
          </Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    marginHorizontal: 16,
    marginVertical: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  cardType: {
    fontSize: 12,
    fontWeight: '600',
    color: '#1A73E8',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  cardNumber: {
    fontSize: 14,
    color: '#666666',
    fontFamily: 'monospace',
  },
  holderName: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1A1A1A',
    marginBottom: 20,
  },
  balanceSection: {
    marginBottom: 20,
    paddingVertical: 16,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: '#F0F0F0',
  },
  balanceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  balanceLabel: {
    fontSize: 13,
    color: '#888888',
  },
  balanceValue: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1A1A1A',
  },
  progressBar: {
    height: 6,
    backgroundColor: '#E8E8E8',
    borderRadius: 3,
    marginVertical: 12,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#1A73E8',
    borderRadius: 3,
  },
  detailsSection: {
    gap: 12,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  detailLabel: {
    fontSize: 14,
    color: '#888888',
  },
  detailValue: {
    fontSize: 14,
    fontWeight: '500',
    color: '#1A1A1A',
  },
  totalPayment: {
    fontWeight: '700',
    color: '#FF3B30',
  },
});
