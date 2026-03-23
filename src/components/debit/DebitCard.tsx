import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { DebitCardData } from '../../types/cards.types';
import { CardVariant, CARD_VARIANT_LABELS } from '../../constants/cardTypes';

interface DebitCardProps {
  data: DebitCardData;
}

const formatCurrency = (amount: number): string => {
  return `$${amount.toLocaleString('es-MX', { minimumFractionDigits: 2 })}`;
};

export const DebitCard: React.FC<DebitCardProps> = ({ data }) => {
  return (
    <View style={styles.card}>
      <View style={styles.cardHeader}>
        <View style={styles.headerLeft}>
          <Text style={styles.cardType}>Tarjeta de Débito</Text>
          {data.variant === CardVariant.VIRTUAL && (
            <View style={styles.variantBadge}>
              <Text style={styles.variantText}>{CARD_VARIANT_LABELS[data.variant]}</Text>
            </View>
          )}
        </View>
        <Text style={styles.cardNumber}>{data.cardNumber}</Text>
      </View>

      <Text style={styles.holderName}>{data.holderName}</Text>

      <View style={styles.balanceSection}>
        <Text style={styles.balanceLabel}>Saldo disponible</Text>
        <Text style={styles.mainBalance}>{formatCurrency(data.availableBalance)}</Text>
      </View>

      <View style={styles.detailsSection}>
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Cuenta vinculada</Text>
          <Text style={styles.detailValue}>{data.linkedAccount}</Text>
        </View>
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Último depósito</Text>
          <Text style={styles.detailValue}>{formatCurrency(data.lastDeposit)}</Text>
        </View>
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Fecha depósito</Text>
          <Text style={styles.detailValue}>{data.lastDepositDate}</Text>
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
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  cardType: {
    fontSize: 12,
    fontWeight: '600',
    color: '#34A853',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  variantBadge: {
    backgroundColor: '#E8E8E8',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  variantText: {
    fontSize: 10,
    fontWeight: '600',
    color: '#666666',
    textTransform: 'uppercase',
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
    alignItems: 'center',
  },
  balanceLabel: {
    fontSize: 13,
    color: '#888888',
    marginBottom: 4,
  },
  mainBalance: {
    fontSize: 28,
    fontWeight: '700',
    color: '#34A853',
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
});
