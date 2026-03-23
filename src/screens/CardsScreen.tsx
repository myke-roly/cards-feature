import React, { useState, useMemo } from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, TouchableOpacity, StatusBar } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { CardDisplay, CardSelectorModal } from '../components';
import { useCardSwitch } from '../hooks/useCardSwitch';
import { CardType } from '../constants/cardTypes';

const CARD_TYPE_GRADIENTS: Record<CardType, [string, string]> = {
  [CardType.CREDIT]: ['#1A73E8', '#4A90D9'],
  [CardType.DEBIT]: ['#34A853', '#5CB85C'],
  [CardType.ADDITIONAL]: ['#EA4335', '#F06292'],
};

const CARD_TYPE_STATUS_COLORS: Record<CardType, string> = {
  [CardType.CREDIT]: '#1A73E8',
  [CardType.DEBIT]: '#34A853',
  [CardType.ADDITIONAL]: '#EA4335',
};

export const CardsScreen: React.FC = () => {
  const [modalVisible, setModalVisible] = useState(false);
  const { activeType, setActiveType, cardData, loading, error, cardSummaries } = useCardSwitch();
  const activeSummary = cardSummaries.find(s => s.type === activeType);

  const gradientColors = useMemo(() => {
    return CARD_TYPE_GRADIENTS[activeType] || CARD_TYPE_GRADIENTS[CardType.CREDIT];
  }, [activeType]);

  const statusBarColor = useMemo(() => {
    return CARD_TYPE_STATUS_COLORS[activeType] || CARD_TYPE_STATUS_COLORS[CardType.CREDIT];
  }, [activeType]);

  const getActiveLabel = (): string => {
    if (!activeSummary) return 'Seleccionar tarjeta';
    let label = activeSummary.label;
    if (activeSummary.isVirtual) {
      label += ' virtual';
    } else if (activeSummary.type !== CardType.ADDITIONAL) {
      label += ' física';
    }
    return label;
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={statusBarColor} />

      {/* Top Navigation Bar & Header */}
      <LinearGradient
        colors={gradientColors}
        style={styles.headerGradient}
      >
        <SafeAreaView>
          <View style={styles.topNav}>
            <TouchableOpacity hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
              <Ionicons name="chevron-back" size={24} color="#FFF" />
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => setModalVisible(true)}
              style={styles.accountSelector}
            >
              <View style={[styles.selectorDot, { backgroundColor: activeSummary?.color || '#F97316' }]} />
              <Text style={styles.selectorText}>{getActiveLabel()}</Text>
              <Ionicons name="chevron-down" size={16} color="#FFF" />
            </TouchableOpacity>

            <TouchableOpacity hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
              <Ionicons name="help-circle-outline" size={24} color="#FFF" />
            </TouchableOpacity>
          </View>

          <View style={styles.cardInfoSection}>
            <Text style={styles.cardNumberText}>
              <Text style={styles.cardNumberHidden}>•••• •••• •••• </Text>
              {activeSummary?.isEnabled ? activeSummary.lastFourDigits : '••••'}
            </Text>
            <TouchableOpacity style={styles.revealDataBtn}>
              <Text style={styles.revealDataText}>Ver datos</Text>
              <Ionicons name="eye-outline" size={16} color="#FFF" />
            </TouchableOpacity>
          </View>
        </SafeAreaView>
      </LinearGradient>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <CardDisplay activeType={activeType} cardData={cardData} loading={loading} error={error} />
      </ScrollView>

      {/* Card Selector Modal */}
      <CardSelectorModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        onSelect={setActiveType}
        cardSummaries={cardSummaries}
        activeType={activeType}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F7',
  },
  headerGradient: {
    paddingTop: 16,
    paddingBottom: 48,
    paddingHorizontal: 24,
  },
  topNav: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  accountSelector: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
    gap: 8,
  },
  selectorDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  selectorText: {
    color: '#FFF',
    fontSize: 14,
    fontWeight: '500',
  },
  cardInfoSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 16,
  },
  cardNumberText: {
    fontSize: 22,
    fontWeight: '600',
    color: '#FFF',
    letterSpacing: 2,
  },
  cardNumberHidden: {
    fontSize: 22,
    fontWeight: '600',
    color: '#FFF',
  },
  revealDataBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.4)',
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 6,
    gap: 6,
  },
  revealDataText: {
    color: '#FFF',
    fontSize: 13,
    fontWeight: '500',
  },
  content: {
    flex: 1,
    marginTop: -32,
    zIndex: 10,
    paddingHorizontal: 16,
  },
});
