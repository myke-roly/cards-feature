import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useGetMovements } from '../../hooks/credit/useGetMovements';
import { MovementItem } from './MovementItem';

interface MovementsListProps {
  cardId: string;
  maxItems?: number;
  onViewMore?: () => void;
}

export const MovementsList: React.FC<MovementsListProps> = ({
  cardId,
  maxItems = 3,
  onViewMore,
}) => {
  const { data: movements, loading, error } = useGetMovements(cardId);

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

  if (movements.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyText}>No hay movimientos recientes</Text>
      </View>
    );
  }

  const displayedMovements = movements.slice(0, maxItems);
  const hasMore = movements.length > maxItems;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Últimos movimientos</Text>

      <View style={styles.list}>
        {displayedMovements.map((movement, index) => (
          <React.Fragment key={movement.id}>
            <MovementItem movement={movement} />
            {index < displayedMovements.length - 1 && <View style={styles.divider} />}
          </React.Fragment>
        ))}
      </View>

      {hasMore && onViewMore && (
        <TouchableOpacity style={styles.viewMoreButton} onPress={onViewMore} activeOpacity={0.7}>
          <Text style={styles.viewMoreText}>Ver más</Text>
          <Text style={styles.viewMoreArrow}>›</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    marginVertical: 8,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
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
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1A1A1A',
    paddingHorizontal: 16,
    paddingTop: 20,
    paddingBottom: 12,
  },
  list: {
    paddingBottom: 8,
  },
  divider: {
    height: 1,
    backgroundColor: '#F5F5F5',
    marginHorizontal: 16,
  },
  viewMoreButton: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
  },
  viewMoreText: {
    fontSize: 15,
    fontWeight: '500',
    color: '#1A73E8',
  },
  viewMoreArrow: {
    fontSize: 20,
    color: '#1A73E8',
  },
  emptyContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 40,
    marginVertical: 8,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 14,
    color: '#888888',
  },
});
