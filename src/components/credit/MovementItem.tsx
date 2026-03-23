import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Movement, MovementType } from '../../types/cards.types';

interface MovementItemProps {
  movement: Movement;
}

const formatCurrency = (amount: number): string => {
  const isNegative = amount < 0;
  const absAmount = Math.abs(amount);
  const formatted = `$${absAmount.toLocaleString('es-MX', { minimumFractionDigits: 2 })}`;
  return isNegative ? `-${formatted}` : formatted;
};

const getTypeIcon = (type: MovementType): string => {
  switch (type) {
    case MovementType.PURCHASE:
      return 'cart-outline';
    case MovementType.PAYMENT:
      return 'checkmark-circle-outline';
    case MovementType.REFUND:
      return 'return-up-back-outline';
    case MovementType.CASH_ADVANCE:
      return 'cash-outline';
    case MovementType.INTEREST:
      return 'trending-up-outline';
    case MovementType.FEE:
      return 'card-outline';
    default:
      return 'receipt-outline';
  }
};

const getTypeColor = (type: MovementType): string => {
  switch (type) {
    case MovementType.PURCHASE:
      return '#1A73E8';
    case MovementType.PAYMENT:
      return '#34A853';
    case MovementType.REFUND:
      return '#34A853';
    case MovementType.CASH_ADVANCE:
      return '#F9AB00';
    case MovementType.INTEREST:
      return '#EA4335';
    case MovementType.FEE:
      return '#EA4335';
    default:
      return '#888888';
  }
};

const formatDate = (dateString: string): string => {
  const date = new Date(dateString);
  const options: Intl.DateTimeFormatOptions = { month: 'short', day: 'numeric' };
  return date.toLocaleDateString('es-MX', options);
};

export const MovementItem: React.FC<MovementItemProps> = ({ movement }) => {
  const isPositive = movement.type === MovementType.PAYMENT || movement.type === MovementType.REFUND;
  const iconColor = getTypeColor(movement.type);

  return (
    <View style={styles.container}>
      <View style={[styles.iconContainer, { backgroundColor: `${iconColor}15` }]}>
        <Ionicons name={getTypeIcon(movement.type) as any} size={20} color={iconColor} />
      </View>

      <View style={styles.content}>
        <Text style={styles.description} numberOfLines={1}>
          {movement.merchant?.name || movement.description}
        </Text>
        {movement.installments && (
          <Text style={styles.installments}>
            Cuota {movement.installments.current} de {movement.installments.total}
          </Text>
        )}
        {movement.merchant?.category && !movement.installments && (
          <Text style={styles.category}>{movement.merchant.category}</Text>
        )}
      </View>

      <View style={styles.amountContainer}>
        <Text style={[styles.amount, isPositive && styles.amountPositive]}>
          {isPositive ? '+' : ''}{formatCurrency(movement.amount)}
        </Text>
        <Text style={styles.date}>{formatDate(movement.date)}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    backgroundColor: '#FFFFFF',
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  content: {
    flex: 1,
    marginRight: 12,
  },
  description: {
    fontSize: 15,
    fontWeight: '500',
    color: '#1A1A1A',
    marginBottom: 2,
  },
  installments: {
    fontSize: 12,
    color: '#888888',
  },
  category: {
    fontSize: 12,
    color: '#888888',
  },
  amountContainer: {
    alignItems: 'flex-end',
  },
  amount: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1A1A1A',
    marginBottom: 2,
  },
  amountPositive: {
    color: '#34A853',
  },
  date: {
    fontSize: 12,
    color: '#888888',
  },
});
