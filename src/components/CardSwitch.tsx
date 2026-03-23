import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { CardType } from '../constants/cardTypes';
import { CardSummary } from '../types/cards.types';

interface CardSwitchProps {
  activeType: CardType;
  onTypeChange: (type: CardType) => void;
  cardSummaries: CardSummary[];
}

export const CardSwitch: React.FC<CardSwitchProps> = ({
  activeType,
  onTypeChange,
  cardSummaries,
}) => {
  return (
    <View style={styles.container}>
      {cardSummaries.map((card) => {
        const isActive = card.type === activeType;
        return (
          <TouchableOpacity
            key={card.type}
            style={[
              styles.option,
              isActive && [styles.optionActive, { backgroundColor: card.color }],
            ]}
            onPress={() => onTypeChange(card.type)}
            activeOpacity={0.7}
          >
            <View style={styles.labelRow}>
              <Text style={[styles.cardLabel, isActive && styles.cardLabelActive]}>
                {card.label}
              </Text>
              {card.isVirtual && (
                <View style={[styles.virtualBadge, isActive && styles.virtualBadgeActive]}>
                  <Text style={[styles.virtualText, isActive && styles.virtualTextActive]}>
                    Virtual
                  </Text>
                </View>
              )}
            </View>
            {card.isEnabled ? (
              <Text style={[styles.cardDigits, isActive && styles.cardDigitsActive]}>
                **** {card.lastFourDigits}
              </Text>
            ) : (
              <Text style={[styles.cardDigits, isActive && styles.cardDigitsActive, styles.hiddenDigits]}>
                •••• ••••
              </Text>
            )}
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: '#E8E8E8',
    borderRadius: 12,
    padding: 4,
    marginHorizontal: 16,
    marginVertical: 12,
    gap: 4,
  },
  option: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 8,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 10,
  },
  optionActive: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
  labelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginBottom: 2,
  },
  cardLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#888888',
  },
  cardLabelActive: {
    color: '#FFFFFF',
  },
  virtualBadge: {
    backgroundColor: 'rgba(0, 0, 0, 0.1)',
    paddingHorizontal: 4,
    paddingVertical: 1,
    borderRadius: 3,
  },
  virtualBadgeActive: {
    backgroundColor: 'rgba(255, 255, 255, 0.25)',
  },
  virtualText: {
    fontSize: 8,
    fontWeight: '600',
    color: '#666666',
    textTransform: 'uppercase',
  },
  virtualTextActive: {
    color: '#FFFFFF',
  },
  cardDigits: {
    fontSize: 13,
    fontWeight: '500',
    color: '#666666',
    fontFamily: 'monospace',
  },
  cardDigitsActive: {
    color: 'rgba(255, 255, 255, 0.9)',
  },
  hiddenDigits: {
    letterSpacing: 2,
    fontSize: 11,
  },
});
