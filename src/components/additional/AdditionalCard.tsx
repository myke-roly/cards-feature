import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { AdditionalCardData, AdditionalCardCollection, AdditionalCardStatus } from '../../types/cards.types';
import { ADDITIONAL_CARD_STATUS_LABELS, MAX_ADDITIONAL_CARDS } from '../../constants/cardTypes';

interface AdditionalCardProps {
  data: AdditionalCardCollection;
}

const formatCurrency = (amount: number): string => {
  return `$${amount.toLocaleString('es-MX', { minimumFractionDigits: 2 })}`;
};

const AdditionalCardItem: React.FC<{ data: AdditionalCardData; showSensitiveData: boolean }> = ({
  data,
  showSensitiveData,
}) => {
  const usedPercentage = (data.usedBalance / data.creditLimit) * 100;

  return (
    <View style={styles.card}>
      <View style={styles.cardHeader}>
        <View style={styles.headerLeft}>
          <Text style={styles.cardType}>Tarjeta Adicional</Text>
          <View style={[
            styles.statusBadge,
            { backgroundColor: data.status === AdditionalCardStatus.ACTIVE ? '#34A853' : '#F9AB00' }
          ]}>
            <Text style={styles.statusText}>
              {ADDITIONAL_CARD_STATUS_LABELS[data.status]}
            </Text>
          </View>
        </View>
        {showSensitiveData && (
          <Text style={styles.cardNumber}>{data.cardNumber}</Text>
        )}
      </View>

      <Text style={styles.holderName}>{data.holderName}</Text>

      {showSensitiveData && data.status === AdditionalCardStatus.ACTIVE && (
        <>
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
              <Text style={styles.detailLabel}>Titular principal</Text>
              <Text style={styles.detailValue}>{data.mainCardHolder}</Text>
            </View>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Parentesco</Text>
              <Text style={styles.detailValue}>{data.relationship}</Text>
            </View>
          </View>
        </>
      )}

      {data.status === AdditionalCardStatus.PENDING && (
        <View style={styles.pendingSection}>
          <Text style={styles.pendingText}>
            Esta tarjeta está pendiente de habilitación
          </Text>
          <TouchableOpacity style={styles.secondaryButton} activeOpacity={0.8}>
            <Text style={styles.secondaryButtonText}>Ver instrucciones</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
};

const PendingAdditionalCard: React.FC<{ data: AdditionalCardData }> = ({ data }) => {
  return (
    <View style={[styles.card, styles.pendingCard]}>
      <View style={styles.cardHeader}>
        <View style={styles.headerLeft}>
          <Text style={styles.cardType}>Tarjeta Adicional</Text>
          <View style={[styles.statusBadge, { backgroundColor: '#F9AB00' }]}>
            <Text style={styles.statusText}>Pendiente</Text>
          </View>
        </View>
      </View>

      <Text style={styles.holderName}>{data.holderName}</Text>

      <View style={styles.pendingSection}>
        <Text style={styles.pendingText}>
          Esta tarjeta está pendiente de habilitación
        </Text>
        <TouchableOpacity style={styles.secondaryButton} activeOpacity={0.8}>
          <Text style={styles.secondaryButtonText}>Ver instrucciones para habilitar</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const RequestAdditionalCard: React.FC<{ canRequest: boolean }> = ({ canRequest }) => {
  if (!canRequest) {
    return (
      <View style={styles.card}>
        <View style={styles.limitSection}>
          <Text style={styles.limitTitle}>Límite alcanzado</Text>
          <Text style={styles.limitSubtitle}>
            Has alcanzado el máximo de {MAX_ADDITIONAL_CARDS} tarjetas adicionales
          </Text>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.card}>
      <View style={styles.requestSection}>
        <Text style={styles.requestTitle}>¿Necesitas una tarjeta adicional?</Text>
        <Text style={styles.requestSubtitle}>
          Solicita hasta {MAX_ADDITIONAL_CARDS} tarjetas adicionales para tu familia
        </Text>
        <TouchableOpacity style={styles.primaryButton} activeOpacity={0.8}>
          <Text style={styles.primaryButtonText}>Solicitar adicional</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export const AdditionalCard: React.FC<AdditionalCardProps> = ({ data }) => {
  // Caso 1: No tiene adicionales
  if (data.totalCount === 0) {
    return <RequestAdditionalCard canRequest={true} />;
  }

  const activeCards = data.cards.filter(c => c.status === AdditionalCardStatus.ACTIVE);
  const pendingCards = data.cards.filter(c => c.status === AdditionalCardStatus.PENDING);

  // Caso 2: Solo una activa
  if (activeCards.length === 1 && pendingCards.length === 0) {
    return (
      <View>
        <AdditionalCardItem data={activeCards[0]} showSensitiveData={true} />
        <RequestAdditionalCard canRequest={data.canRequestMore} />
      </View>
    );
  }

  // Caso 3: Una activa + pendientes
  if (activeCards.length === 1 && pendingCards.length > 0) {
    return (
      <View>
        <AdditionalCardItem data={activeCards[0]} showSensitiveData={true} />
        {pendingCards.map((card) => (
          <PendingAdditionalCard key={card.id} data={card} />
        ))}
        <RequestAdditionalCard canRequest={data.canRequestMore} />
      </View>
    );
  }

  // Caso 4: Múltiples activas (2 o 3)
  if (activeCards.length >= 2) {
    return (
      <View>
        {data.cards.map((card) => (
          <AdditionalCardItem
            key={card.id}
            data={card}
            showSensitiveData={card.status === AdditionalCardStatus.ACTIVE}
          />
        ))}
        <RequestAdditionalCard canRequest={data.canRequestMore} />
      </View>
    );
  }

  // Caso 5: Solo pendientes (no debería pasar pero por si acaso)
  if (activeCards.length === 0 && pendingCards.length > 0) {
    return (
      <View>
        {pendingCards.map((card) => (
          <PendingAdditionalCard key={card.id} data={card} />
        ))}
        <RequestAdditionalCard canRequest={data.canRequestMore} />
      </View>
    );
  }

  return null;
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
  pendingCard: {
    backgroundColor: '#FFFBF0',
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
    color: '#EA4335',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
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
    backgroundColor: '#EA4335',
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
  pendingSection: {
    alignItems: 'center',
    paddingVertical: 16,
    borderTopWidth: 1,
    borderColor: '#F0F0F0',
    marginTop: 10,
  },
  pendingText: {
    fontSize: 13,
    color: '#888888',
    marginBottom: 12,
    textAlign: 'center',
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
  primaryButton: {
    backgroundColor: '#1A73E8',
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryButtonText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  secondaryButton: {
    backgroundColor: '#F0F0F0',
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  secondaryButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1A1A1A',
  },
  limitSection: {
    alignItems: 'center',
    paddingVertical: 20,
  },
  limitTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#888888',
    marginBottom: 8,
  },
  limitSubtitle: {
    fontSize: 13,
    color: '#AAAAAA',
    textAlign: 'center',
  },
});
