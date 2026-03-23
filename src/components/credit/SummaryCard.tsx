import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Summary, SummaryStatus } from '../../types/cards.types';

interface SummaryCardProps {
  summary: Summary;
}

const formatCurrency = (amount: number): string => {
  return `$${amount.toLocaleString('es-MX', { minimumFractionDigits: 2 })}`;
};

const getStatusColor = (status: SummaryStatus): string => {
  switch (status) {
    case SummaryStatus.PAID:
      return '#34A853';
    case SummaryStatus.PENDING:
      return '#F9AB00';
    case SummaryStatus.PARTIAL:
      return '#1A73E8';
    case SummaryStatus.OVERDUE:
      return '#EA4335';
    default:
      return '#888888';
  }
};

const getStatusLabel = (status: SummaryStatus): string => {
  switch (status) {
    case SummaryStatus.PAID:
      return 'Pagado';
    case SummaryStatus.PENDING:
      return 'Pendiente';
    case SummaryStatus.PARTIAL:
      return 'Pago parcial';
    case SummaryStatus.OVERDUE:
      return 'Vencido';
    default:
      return '';
  }
};

export const SummaryCard: React.FC<SummaryCardProps> = ({ summary }) => {
  const statusColor = getStatusColor(summary.status);

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <View>
          <Text style={styles.period}>{summary.period}</Text>
          <Text style={styles.cutoffDate}>Corte: {summary.cutoffDate}</Text>
        </View>
        <View style={[styles.statusBadge, { backgroundColor: statusColor }]}>
          <Text style={styles.statusText}>{getStatusLabel(summary.status)}</Text>
        </View>
      </View>

      <View style={styles.divider} />

      <View style={styles.detailsGrid}>
        <View style={styles.detailItem}>
          <Text style={styles.detailLabel}>Saldo anterior</Text>
          <Text style={styles.detailValue}>{formatCurrency(summary.previousBalance)}</Text>
        </View>
        <View style={styles.detailItem}>
          <Text style={styles.detailLabel}>Compras</Text>
          <Text style={styles.detailValue}>{formatCurrency(summary.charges)}</Text>
        </View>
        <View style={styles.detailItem}>
          <Text style={styles.detailLabel}>Pagos</Text>
          <Text style={[styles.detailValue, { color: '#34A853' }]}>
            -{formatCurrency(summary.payments)}
          </Text>
        </View>
        <View style={styles.detailItem}>
          <Text style={styles.detailLabel}>Intereses</Text>
          <Text style={styles.detailValue}>{formatCurrency(summary.interest)}</Text>
        </View>
      </View>

      <View style={styles.divider} />

      <View style={styles.paymentSection}>
        <View style={styles.paymentRow}>
          <Text style={styles.paymentLabel}>Pago mínimo</Text>
          <Text style={styles.paymentValue}>{formatCurrency(summary.minimumPayment)}</Text>
        </View>
        <View style={styles.paymentRow}>
          <Text style={styles.paymentLabel}>Pago total</Text>
          <Text style={[styles.paymentValue, styles.totalPayment]}>
            {formatCurrency(summary.totalPayment)}
          </Text>
        </View>
        <Text style={styles.dueDate}>Vence: {summary.dueDate}</Text>
      </View>

      {summary.status !== SummaryStatus.PAID && (
        <TouchableOpacity style={styles.payButton} activeOpacity={0.8}>
          <Text style={styles.payButtonText}>Pagar</Text>
        </TouchableOpacity>
      )}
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
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  period: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1A1A1A',
    marginBottom: 4,
  },
  cutoffDate: {
    fontSize: 13,
    color: '#888888',
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#FFFFFF',
    textTransform: 'uppercase',
  },
  divider: {
    height: 1,
    backgroundColor: '#F0F0F0',
    marginVertical: 16,
  },
  detailsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
  },
  detailItem: {
    width: '45%',
  },
  detailLabel: {
    fontSize: 12,
    color: '#888888',
    marginBottom: 4,
  },
  detailValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1A1A1A',
  },
  paymentSection: {
    gap: 8,
  },
  paymentRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  paymentLabel: {
    fontSize: 14,
    color: '#666666',
  },
  paymentValue: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1A1A1A',
  },
  totalPayment: {
    color: '#EA4335',
  },
  dueDate: {
    fontSize: 12,
    color: '#888888',
    marginTop: 4,
  },
  payButton: {
    backgroundColor: '#1A73E8',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 16,
  },
  payButtonText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#FFFFFF',
  },
});
