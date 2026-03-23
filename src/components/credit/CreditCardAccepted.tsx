import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { CreditCardData } from '../../types/cards.types';
import { CREDIT_CARD_STATUS_LABELS, CARD_VARIANT_LABELS } from '../../constants/cardTypes';

interface CreditCardAcceptedProps {
  data: CreditCardData;
}

const formatCurrency = (amount: number): string => {
  return `$${amount.toLocaleString('es-MX', { minimumFractionDigits: 2 })}`;
};

export const CreditCardAccepted: React.FC<CreditCardAcceptedProps> = ({ data }) => {
  return (
    <View style={styles.card}>
      <View style={styles.cardHeader}>
        <View style={styles.headerLeft}>
          <Text style={styles.cardType}>Tarjeta de Crédito</Text>
          <View style={styles.badgeRow}>
            <View style={[styles.statusBadge, { backgroundColor: '#F9AB00' }]}>
              <Text style={styles.statusText}>{CREDIT_CARD_STATUS_LABELS[data.status]}</Text>
            </View>
            <View style={styles.variantBadge}>
              <Text style={styles.variantText}>{CARD_VARIANT_LABELS[data.variant]}</Text>
            </View>
          </View>
        </View>
      </View>

      <Text style={styles.holderName}>{data.holderName}</Text>

      <View style={styles.benefitsSection}>
        <Text style={styles.benefitsTitle}>Aprovecha nuestros beneficios</Text>
        <View style={styles.benefitRow}>
          <Text style={styles.benefitLabel}>Límite de crédito aprobado</Text>
          <Text style={styles.benefitValue}>{formatCurrency(data.creditLimit)}</Text>
        </View>
      </View>

      <TouchableOpacity style={styles.primaryButton} activeOpacity={0.8}>
        <Text style={styles.primaryButtonText}>Habilitar tarjeta</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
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
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  headerLeft: {
    flex: 1,
  },
  cardType: {
    fontSize: 12,
    fontWeight: '600',
    color: '#1A73E8',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 4,
  },
  badgeRow: {
    flexDirection: 'row',
    gap: 6,
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
  },
  statusText: {
    fontSize: 10,
    fontWeight: '600',
    color: '#FFFFFF',
    textTransform: 'uppercase',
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
  holderName: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1A1A1A',
    marginBottom: 20,
  },
  benefitsSection: {
    backgroundColor: '#FFF8E1',
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
  },
  benefitsTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#F9AB00',
    marginBottom: 12,
  },
  benefitRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  benefitLabel: {
    fontSize: 13,
    color: '#666666',
  },
  benefitValue: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1A1A1A',
  },
  primaryButton: {
    backgroundColor: '#1A73E8',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
  },
  primaryButtonText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#FFFFFF',
  },
});
