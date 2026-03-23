import React from 'react';
import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { CardType } from '../constants/cardTypes';
import { CardData, CreditCardData, DebitCardData, AdditionalCardData } from '../types/cards.types';

interface CardDisplayProps {
  cardData: CardData | null;
  loading: boolean;
  error: string | null;
}

const formatCurrency = (amount: number): string => {
  return `$${amount.toLocaleString('es-MX', { minimumFractionDigits: 2 })}`;
};

const CreditCardContent: React.FC<{ data: CreditCardData }> = ({ data }) => (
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
        <View
          style={[styles.progressFill, { width: `${(data.usedBalance / data.creditLimit) * 100}%` }]}
        />
      </View>
      <View style={styles.balanceRow}>
        <Text style={styles.balanceLabel}>Usado</Text>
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

const DebitCardContent: React.FC<{ data: DebitCardData }> = ({ data }) => (
  <View style={styles.card}>
    <View style={styles.cardHeader}>
      <Text style={styles.cardType}>Tarjeta de Débito</Text>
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

const AdditionalCardContent: React.FC<{ data: AdditionalCardData }> = ({ data }) => (
  <View style={styles.card}>
    <View style={styles.cardHeader}>
      <Text style={styles.cardType}>Tarjeta Adicional</Text>
      <Text style={styles.cardNumber}>{data.cardNumber}</Text>
    </View>

    <Text style={styles.holderName}>{data.holderName}</Text>

    <View style={styles.balanceSection}>
      <View style={styles.balanceRow}>
        <Text style={styles.balanceLabel}>Disponible</Text>
        <Text style={styles.balanceValue}>{formatCurrency(data.availableBalance)}</Text>
      </View>
      <View style={styles.progressBar}>
        <View
          style={[styles.progressFill, { width: `${(data.usedBalance / data.creditLimit) * 100}%` }]}
        />
      </View>
      <View style={styles.balanceRow}>
        <Text style={styles.balanceLabel}>Usado</Text>
        <Text style={styles.balanceLabel}>Límite {formatCurrency(data.creditLimit)}</Text>
      </View>
    </View>

    <View style={styles.detailsSection}>
      <View style={styles.detailRow}>
        <Text style={styles.detailLabel}>Titular principal</Text>
        <Text style={styles.detailValue}>{data.mainCardHolder}</Text>
      </View>
      <View style={styles.detailRow}>
        <Text style={styles.detailLabel}>Parentesco</Text>
        <Text style={styles.detailValue}>{data.relationship}</Text>
      </View>
    </View>
  </View>
);

export const CardDisplay: React.FC<CardDisplayProps> = ({ cardData, loading, error }) => {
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

  switch (cardData.type) {
    case CardType.CREDIT:
      return <CreditCardContent data={cardData} />;
    case CardType.DEBIT:
      return <DebitCardContent data={cardData} />;
    case CardType.ADDITIONAL:
      return <AdditionalCardContent data={cardData} />;
    default:
      return null;
  }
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
    color: '#007AFF',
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
  mainBalance: {
    fontSize: 28,
    fontWeight: '700',
    color: '#1A1A1A',
    textAlign: 'center',
    marginTop: 8,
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
    backgroundColor: '#007AFF',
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
