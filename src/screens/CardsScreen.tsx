import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView } from 'react-native';
import { CardSwitch, CardDisplay } from '../components';
import { useCardSwitch } from '../hooks/useCardSwitch';

export const CardsScreen: React.FC = () => {
  const { activeType, setActiveType, cardData, loading, error, cardSummaries } = useCardSwitch();

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Mis Tarjetas</Text>
        <Text style={styles.subtitle}>Gestiona tus tarjetas desde un solo lugar</Text>
      </View>

      <CardSwitch
        activeType={activeType}
        onTypeChange={setActiveType}
        cardSummaries={cardSummaries}
      />

      <ScrollView style={styles.content}>
        <CardDisplay activeType={activeType} cardData={cardData} loading={loading} error={error} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  header: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 8,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#1A1A1A',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    color: '#888888',
  },
  content: {
    flex: 1,
    paddingTop: 8,
  },
});
