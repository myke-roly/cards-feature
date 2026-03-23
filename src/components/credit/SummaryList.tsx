import React from 'react';
import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useGetSummaries } from '../../hooks/credit/useGetSummaries';
import { SummaryCard } from './SummaryCard';

interface SummaryListProps {
  cardId: string;
  maxItems?: number;
}

export const SummaryList: React.FC<SummaryListProps> = ({
  cardId,
  maxItems = 1,
}) => {
  const { data: summaries, loading, error } = useGetSummaries(cardId);

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="small" color="#1A73E8" />
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.errorContainer}>
        <Ionicons name="alert-circle-outline" size={24} color="#EA4335" />
        <Text style={styles.errorText}>{error}</Text>
      </View>
    );
  }

  if (summaries.length === 0) {
    return null;
  }

  const displayedSummaries = summaries.slice(0, maxItems);

  return (
    <View>
      {displayedSummaries.map((summary) => (
        <SummaryCard key={summary.id} summary={summary} />
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  loadingContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 40,
    marginVertical: 8,
    alignItems: 'center',
  },
  errorContainer: {
    backgroundColor: '#FFF5F5',
    borderRadius: 16,
    padding: 20,
    marginVertical: 8,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  errorText: {
    fontSize: 14,
    color: '#EA4335',
    flex: 1,
  },
});
