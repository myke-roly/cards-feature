import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Modal,
  TouchableOpacity,
  TouchableWithoutFeedback,
  ScrollView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { CardType, CARD_TYPE_LABELS, CARD_VARIANT_LABELS } from '../constants/cardTypes';
import { CardSummary, CreditCardData, DebitCardData, AdditionalCardData } from '../types/cards.types';

interface CardSelectorModalProps {
  visible: boolean;
  onClose: () => void;
  onSelect: (type: CardType) => void;
  cardSummaries: CardSummary[];
  activeType: CardType;
}

const getCardIcon = (type: CardType): string => {
  switch (type) {
    case CardType.CREDIT:
      return 'card';
    case CardType.DEBIT:
      return 'wallet';
    case CardType.ADDITIONAL:
      return 'people';
    default:
      return 'card';
  }
};

const getCardSubtitle = (summary: CardSummary): string => {
  const parts: string[] = [];

  if (summary.isEnabled) {
    parts.push('Activa');
  } else {
    parts.push('Pendiente');
  }

  if (summary.isVirtual) {
    parts.push(CARD_VARIANT_LABELS.virtual);
  }

  if (summary.lastFourDigits) {
    parts.push(`•••• ${summary.lastFourDigits}`);
  }

  return parts.join(' • ');
};

export const CardSelectorModal: React.FC<CardSelectorModalProps> = ({
  visible,
  onClose,
  onSelect,
  cardSummaries,
  activeType,
}) => {
  const handleSelect = (type: CardType) => {
    onSelect(type);
    onClose();
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <TouchableWithoutFeedback onPress={onClose}>
          <View style={styles.backdrop} />
        </TouchableWithoutFeedback>

        <View style={styles.bottomSheet}>
          {/* Handle */}
          <View style={styles.handleContainer}>
            <View style={styles.handle} />
          </View>

          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.title}>Seleccionar tarjeta</Text>
            <Text style={styles.subtitle}>Cambia tu cuenta activa</Text>
          </View>

          {/* Card List */}
          <ScrollView style={styles.cardList} showsVerticalScrollIndicator={false}>
            {cardSummaries.map((summary) => {
              const isActive = summary.type === activeType;

              return (
                <TouchableOpacity
                  key={summary.type}
                  style={[
                    styles.cardItem,
                    isActive && styles.cardItemActive,
                  ]}
                  onPress={() => handleSelect(summary.type)}
                  activeOpacity={0.7}
                >
                  <View style={styles.cardItemLeft}>
                    <View
                      style={[
                        styles.cardIcon,
                        isActive
                          ? { backgroundColor: summary.color }
                          : styles.cardIconInactive,
                      ]}
                    >
                      <Ionicons
                        name={getCardIcon(summary.type) as any}
                        size={20}
                        color={isActive ? '#FFF' : '#666'}
                      />
                    </View>
                    <View style={styles.cardInfo}>
                      <Text
                        style={[
                          styles.cardName,
                          isActive && { color: summary.color },
                        ]}
                      >
                        {summary.label}
                        {summary.additionalCount !== undefined && summary.additionalCount > 0
                          ? ` (${summary.additionalCount})`
                          : ''}
                      </Text>
                      <Text style={styles.cardSubtitle}>
                        {getCardSubtitle(summary)}
                      </Text>
                    </View>
                  </View>

                  {isActive ? (
                    <Ionicons name="checkmark-circle" size={24} color={summary.color} />
                  ) : (
                    <Ionicons name="chevron-forward" size={20} color="#CCC" />
                  )}
                </TouchableOpacity>
              );
            })}
          </ScrollView>

          {/* Add New Card Button */}
          <TouchableOpacity style={styles.addCardButton} activeOpacity={0.7}>
            <Ionicons name="add-circle-outline" size={24} color="#4A2072" />
            <Text style={styles.addCardText}>Añadir nueva tarjeta</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  backdrop: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
  },
  bottomSheet: {
    backgroundColor: '#FFF',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingTop: 8,
    paddingBottom: 40,
    maxHeight: '70%',
  },
  handleContainer: {
    alignItems: 'center',
    paddingVertical: 12,
  },
  handle: {
    width: 48,
    height: 6,
    backgroundColor: '#E0E0E0',
    borderRadius: 3,
  },
  header: {
    paddingHorizontal: 24,
    marginBottom: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1A1A1A',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    color: '#888',
  },
  cardList: {
    paddingHorizontal: 16,
  },
  cardItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    marginBottom: 8,
    borderRadius: 12,
    backgroundColor: '#F5F5F5',
  },
  cardItemActive: {
    backgroundColor: '#F3EFFF',
    borderWidth: 2,
    borderColor: '#4A2072',
  },
  cardItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  cardIcon: {
    width: 48,
    height: 32,
    borderRadius: 6,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cardIconInactive: {
    backgroundColor: '#E8E8E8',
  },
  cardInfo: {
    flex: 1,
  },
  cardName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1A1A1A',
    marginBottom: 2,
  },
  cardSubtitle: {
    fontSize: 12,
    color: '#888',
  },
  addCardButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginHorizontal: 16,
    marginTop: 16,
    padding: 16,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#E8E8E8',
    borderStyle: 'dashed',
  },
  addCardText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#4A2072',
  },
});
