import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { CreditCardData } from '../../types/cards.types';
import { CREDIT_CARD_STATUS_LABELS, CARD_VARIANT_LABELS } from '../../constants/cardTypes';

interface CreditCardCancelledProps {
  data: CreditCardData;
}

export const CreditCardCancelled: React.FC<CreditCardCancelledProps> = ({ data }) => {
  return (
    <View style={styles.card}>
      <View style={styles.cardHeader}>
        <View style={styles.headerLeft}>
          <Text style={styles.cardType}>Tarjeta de Crédito</Text>
          <View style={styles.badgeRow}>
            <View style={[styles.statusBadge, { backgroundColor: '#EA4335' }]}>
              <Text style={styles.statusText}>{CREDIT_CARD_STATUS_LABELS[data.status]}</Text>
            </View>
            <View style={styles.variantBadge}>
              <Text style={styles.variantText}>{CARD_VARIANT_LABELS[data.variant]}</Text>
            </View>
          </View>
        </View>
        <Text style={styles.cardNumber}>{data.cardNumber}</Text>
      </View>

      <Text style={styles.holderName}>{data.holderName}</Text>

      <View style={styles.cancelledMessage}>
        <Text style={styles.cancelledIcon}>⚠️</Text>
        <Text style={styles.cancelledText}>Esta tarjeta ha sido cancelada</Text>
        <Text style={styles.cancelledSubtext}>
          Ya no puedes realizar compras con esta tarjeta
        </Text>
      </View>

      <View style={styles.buttonGroup}>
        <TouchableOpacity style={styles.primaryButton} activeOpacity={0.8}>
          <Text style={styles.primaryButtonText}>Pagar tarjeta</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.secondaryButton} activeOpacity={0.8}>
          <Text style={styles.secondaryButtonText}>Ver resúmenes</Text>
        </TouchableOpacity>
      </View>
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
  cancelledMessage: {
    alignItems: 'center',
    paddingVertical: 20,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: '#F0F0F0',
    marginBottom: 20,
  },
  cancelledIcon: {
    fontSize: 32,
    marginBottom: 8,
  },
  cancelledText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#EA4335',
    marginBottom: 4,
  },
  cancelledSubtext: {
    fontSize: 13,
    color: '#888888',
    textAlign: 'center',
  },
  buttonGroup: {
    gap: 10,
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
  secondaryButton: {
    backgroundColor: '#F0F0F0',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
  },
  secondaryButtonText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1A1A1A',
  },
});
