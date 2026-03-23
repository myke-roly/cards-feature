import React, { useState, useMemo, useRef, useCallback } from 'react';
import { View, Text, StyleSheet, SafeAreaView, Animated, TouchableOpacity, StatusBar, Platform, NativeSyntheticEvent, NativeScrollEvent } from 'react-native';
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

const HEADER_HEIGHT = 180;

export const CardsScreen: React.FC = () => {
  const [modalVisible, setModalVisible] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { activeType, setActiveType, cardData, loading, error, cardSummaries } = useCardSwitch();
  const activeSummary = cardSummaries.find(s => s.type === activeType);
  const scrollY = useRef(new Animated.Value(0)).current;

  const gradientColors = useMemo(() => {
    return CARD_TYPE_GRADIENTS[activeType] || CARD_TYPE_GRADIENTS[CardType.CREDIT];
  }, [activeType]);

  const cardColor = useMemo(() => {
    return CARD_TYPE_STATUS_COLORS[activeType] || CARD_TYPE_STATUS_COLORS[CardType.CREDIT];
  }, [activeType]);

  // Interpolate header opacity (fades out as you scroll)
  const headerOpacity = scrollY.interpolate({
    inputRange: [0, HEADER_HEIGHT * 0.5],
    outputRange: [1, 0],
    extrapolate: 'clamp',
  });

  // Interpolate header translateY (slides up as you scroll)
  const headerTranslateY = scrollY.interpolate({
    inputRange: [0, HEADER_HEIGHT],
    outputRange: [0, -HEADER_HEIGHT / 3],
    extrapolate: 'clamp',
  });

  // Handle scroll to update status bar state
  const handleScroll = useCallback((event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const offsetY = event.nativeEvent.contentOffset.y;
    setIsScrolled(offsetY > HEADER_HEIGHT * 0.7);
  }, []);

  // Animated scroll handler
  const onScroll = Animated.event(
    [{ nativeEvent: { contentOffset: { y: scrollY } } }],
    { useNativeDriver: true, listener: handleScroll }
  );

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
      <StatusBar
        barStyle={isScrolled ? 'dark-content' : 'light-content'}
        backgroundColor={isScrolled ? '#FFFFFF' : cardColor}
        translucent={false}
      />

      <View style={[styles.headerBackground, isScrolled && styles.headerBackgroundWhite]} />

      <Animated.View
        style={[
          styles.headerContainer,
          {
            opacity: headerOpacity,
            transform: [{ translateY: headerTranslateY }],
          },
        ]}
      >
        <LinearGradient colors={gradientColors} style={styles.headerGradient}>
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
      </Animated.View>

      <Animated.ScrollView
        style={styles.content}
        showsVerticalScrollIndicator={false}
        onScroll={onScroll}
        scrollEventThrottle={16}
      >
        <View style={styles.spacer} />
        <CardDisplay activeType={activeType} cardData={cardData} loading={loading} error={error} />
      </Animated.ScrollView>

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
  headerBackground: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: Platform.OS === 'ios' ? 100 : StatusBar.currentHeight || 0,
    backgroundColor: '#1A73E8',
  },
  headerBackgroundWhite: {
    backgroundColor: '#FFFFFF',
  },
  headerContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 5,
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
    marginBottom: 16
  },
  spacer: {
    height: HEADER_HEIGHT + 32,
  },
});
