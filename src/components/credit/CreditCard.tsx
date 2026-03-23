import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { CreditCardData, CreditCardState, CreditCardStatus } from '../../types/cards.types';
import { CardVariant, CREDIT_CARD_STATUS_LABELS, CARD_VARIANT_LABELS } from '../../constants/cardTypes';

interface CreditCardProps {
  data: CreditCardState;
}

const formatCurrency = (amount: number): string => {
  return `$${amount.toLocaleString('es-MX', { minimumFractionDigits: 2 })}`;
};

const CreditCardItem: React.FC<{ data: CreditCardData }> = ({ data }) => {
  const usedPercentage = (data.usedBalance / data.creditLimit) * 100;
  const isActive = data.status === CreditCardStatus.ENABLED;

  if (isActive) {
    return (
      <View>
        <View style={styles.walletCard}>
          <Text style={styles.walletLabel}>Movimientos</Text>
          <View style={styles.walletAmountContainer}>
            <Text style={styles.walletMainAmount}>{formatCurrency(data.availableBalance)}</Text>
            <Text style={styles.walletSubAmount}>U$D 23</Text>
          </View>
          <Text style={styles.walletLimitText}>
            Tu límite es de <Text style={styles.walletLimitBold}>{formatCurrency(data.creditLimit)}</Text>
          </Text>

          <View style={styles.walletDivider} />

          <View style={styles.walletDatesRow}>
            <View>
              <Text style={styles.walletDateLabel}>Cierra</Text>
              <Text style={styles.walletDateValue}>{data.cutoffDate}</Text>
            </View>
            <View style={{ alignItems: 'flex-end' }}>
              <Text style={styles.walletDateLabel}>Vence</Text>
              <Text style={styles.walletDateValue}>12 de mayo</Text>
            </View>
          </View>
        </View>

        <View style={styles.walletCard}>
          <Text style={styles.walletAutoDebitText}>Estás adherido al débito automático por el pago total</Text>
          <TouchableOpacity>
            <Text style={styles.walletStopDebit}>Stop debit</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.walletCard}>
          <Text style={styles.walletLabel}>Últimos movimientos</Text>

          <View style={styles.walletTxItem}>
            <View>
              <Text style={styles.walletTxTitle}>Adidas</Text>
              <Text style={styles.walletTxSub}>Cuota 4 de 8</Text>
            </View>
            <View style={{ alignItems: 'flex-end' }}>
              <Text style={styles.walletTxAmount}>$ 32.340,00</Text>
              <Text style={styles.walletTxSub}>Mar 4</Text>
            </View>
          </View>
          <View style={styles.walletTxDivider} />

          <View style={styles.walletTxItem}>
            <View>
              <Text style={styles.walletTxTitle}>La Panera Rosa</Text>
            </View>
            <View style={{ alignItems: 'flex-end' }}>
              <Text style={styles.walletTxAmount}>$ 15.250,00</Text>
              <Text style={styles.walletTxSub}>Sab 1</Text>
            </View>
          </View>
          <View style={styles.walletTxDivider} />

          <View style={styles.walletTxItem}>
            <View>
              <Text style={styles.walletTxTitle}>Bonificación promo ABC</Text>
            </View>
            <View style={{ alignItems: 'flex-end' }}>
              <Text style={[styles.walletTxAmount, { color: '#2D8A5B' }]}>$ 7.500,00</Text>
              <Text style={styles.walletTxSub}>Vie 28</Text>
            </View>
          </View>

          <TouchableOpacity style={styles.walletViewMore}>
            <Text style={styles.walletViewMoreText}>Ver más</Text>
            <Text style={[styles.walletViewMoreText, { fontSize: 20, marginTop: -2 }]}>›</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.card}>
      <View style={styles.cardHeader}>
        <View style={styles.headerLeft}>
          <Text style={styles.cardType}>Tarjeta de Crédito</Text>
          <View style={styles.badgeRow}>
            <View style={[
              styles.statusBadge,
              { backgroundColor: data.status === CreditCardStatus.ACCEPTED ? '#F9AB00' : '#EA4335' }
            ]}>
              <Text style={styles.statusText}>{CREDIT_CARD_STATUS_LABELS[data.status]}</Text>
            </View>
            <View style={styles.variantBadge}>
              <Text style={styles.variantText}>{CARD_VARIANT_LABELS[data.variant]}</Text>
            </View>
          </View>
        </View>
        {data.status !== CreditCardStatus.ACCEPTED && (
          <Text style={styles.cardNumber}>{data.cardNumber}</Text>
        )}
      </View>

      <Text style={styles.holderName}>{data.holderName}</Text>

      {data.status === CreditCardStatus.ACCEPTED && (
        <View style={styles.benefitsSection}>
          <Text style={styles.benefitsTitle}>Aprovecha nuestros beneficios</Text>
          <View style={styles.benefitRow}>
            <Text style={styles.benefitLabel}>Límite de crédito aprobado</Text>
            <Text style={styles.benefitValue}>{formatCurrency(data.creditLimit)}</Text>
          </View>
        </View>
      )}

      {data.status === CreditCardStatus.CANCELLED && (
        <View style={styles.cancelledMessage}>
          <Text style={styles.cancelledIcon}>⚠️</Text>
          <Text style={styles.cancelledText}>Esta tarjeta ha sido cancelada</Text>
          <Text style={styles.cancelledSubtext}>
            Ya no puedes realizar compras con esta tarjeta
          </Text>
        </View>
      )}

      {data.status === CreditCardStatus.ACCEPTED && (
        <TouchableOpacity style={styles.primaryButton} activeOpacity={0.8}>
          <Text style={styles.primaryButtonText}>Habilitar tarjeta</Text>
        </TouchableOpacity>
      )}

      {data.status === CreditCardStatus.CANCELLED && (
        <View style={styles.buttonGroup}>
          <TouchableOpacity style={styles.primaryButton} activeOpacity={0.8}>
            <Text style={styles.primaryButtonText}>Pagar tarjeta</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.secondaryButton} activeOpacity={0.8}>
            <Text style={styles.secondaryButtonText}>Ver resúmenes</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
};

const RequestPhysicalCard: React.FC = () => {
  return (
    <View style={styles.card}>
      <View style={styles.requestSection}>
        <Text style={styles.requestTitle}>¿Quieres una tarjeta física?</Text>
        <Text style={styles.requestSubtitle}>
          Solicita tu tarjeta física y úsala en establecimientos físicos
        </Text>
        <TouchableOpacity style={styles.primaryButton} activeOpacity={0.8}>
          <Text style={styles.primaryButtonText}>Solicitar tarjeta física</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const EnablePhysicalCard: React.FC<{ data: CreditCardData }> = ({ data }) => {
  return (
    <View style={[styles.card, styles.pendingPhysicalCard]}>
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

      <View style={styles.pendingPhysicalSection}>
        <Text style={styles.pendingPhysicalTitle}>Tu tarjeta física está lista</Text>
        <Text style={styles.pendingPhysicalSubtitle}>
          Habilítala para usarla en establecimientos físicos
        </Text>
        <TouchableOpacity style={styles.primaryButton} activeOpacity={0.8}>
          <Text style={styles.primaryButtonText}>Habilitar tarjeta física</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export const CreditCard: React.FC<CreditCardProps> = ({ data }) => {
  const hasVirtual = !!data.virtualCard;
  const hasPhysical = !!data.physicalCard;
  const virtualEnabled = hasVirtual && data.virtualCard!.status === CreditCardStatus.ENABLED;
  const physicalEnabled = hasPhysical && data.physicalCard!.status === CreditCardStatus.ENABLED;
  const physicalPending = hasPhysical && data.physicalCard!.status === CreditCardStatus.ACCEPTED;

  // Caso 1: Virtual habilitada + Física pendiente
  if (hasVirtual && virtualEnabled && hasPhysical && physicalPending) {
    return (
      <View>
        <CreditCardItem data={data.virtualCard!} />
        <EnablePhysicalCard data={data.physicalCard!} />
      </View>
    );
  }

  // Caso 2: Física habilitada (prioridad)
  if (hasPhysical && physicalEnabled) {
    return <CreditCardItem data={data.physicalCard!} />;
  }

  // Caso 3: Solo virtual habilitada
  if (hasVirtual && virtualEnabled) {
    return (
      <View>
        <CreditCardItem data={data.virtualCard!} />
        <RequestPhysicalCard />
      </View>
    );
  }

  // Caso 4: Solo virtual pendiente
  if (hasVirtual && !virtualEnabled) {
    return <CreditCardItem data={data.virtualCard!} />;
  }

  // Caso 5: Solo física pendiente
  if (hasPhysical && physicalPending) {
    return <CreditCardItem data={data.physicalCard!} />;
  }

  // No tiene ninguna tarjeta
  return (
    <View style={styles.card}>
      <View style={styles.emptySection}>
        <Text style={styles.emptyText}>No tienes tarjetas de crédito</Text>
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
  primaryButton: {
    backgroundColor: '#1A73E8',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryButtonText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#FFFFFF',
    width: '100%',
  },
  buttonGroup: {
    gap: 10,
  },
  secondaryButton: {
    backgroundColor: '#F0F0F0',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  secondaryButtonText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1A1A1A',
  },
  requestSection: {
    alignItems: 'center',
    paddingVertical: 10,
  },
  requestTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1A1A1A',
    marginBottom: 8,
  },
  requestSubtitle: {
    fontSize: 13,
    color: '#888888',
    textAlign: 'center',
    marginBottom: 16,
  },
  emptySection: {
    alignItems: 'center',
    paddingVertical: 40,
  },
  emptyText: {
    fontSize: 14,
    color: '#888888',
  },
  pendingPhysicalCard: {
    backgroundColor: '#F0F7FF',
    borderWidth: 1,
    borderColor: '#1A73E8',
    borderStyle: 'dashed',
  },
  pendingPhysicalSection: {
    alignItems: 'center',
    paddingVertical: 10,
    borderTopWidth: 1,
    borderTopColor: '#D0E3FF',
    marginTop: 10,
    paddingTop: 20,
  },
  pendingPhysicalTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1A73E8',
    marginBottom: 8,
  },
  pendingPhysicalSubtitle: {
    fontSize: 13,
    color: '#666666',
    textAlign: 'center',
    marginBottom: 16,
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
  walletSubAmount: {
    fontSize: 18,
    fontWeight: '500',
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
  walletAutoDebitText: {
    fontSize: 14,
    color: '#000000',
    marginBottom: 12,
  },
  walletStopDebit: {
    color: '#6200EE',
    fontWeight: '600',
    fontSize: 14,
    textDecorationLine: 'underline',
  },
  walletTxItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  walletTxTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#000000',
    marginBottom: 2,
  },
  walletTxSub: {
    fontSize: 12,
    color: '#666666',
  },
  walletTxAmount: {
    fontSize: 15,
    fontWeight: '600',
    color: '#000000',
    marginBottom: 2,
  },
  walletTxDivider: {
    height: 1,
    backgroundColor: '#F9F9F9',
    marginBottom: 12,
  },
  walletViewMore: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 8,
    paddingTop: 8,
  },
  walletViewMoreText: {
    color: '#6200EE',
    fontWeight: '500',
    fontSize: 15,
  },
});
