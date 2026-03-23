import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export const CreditCardEmpty: React.FC = () => {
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
    marginVertical: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  emptySection: {
    alignItems: 'center',
    paddingVertical: 40,
  },
  emptyText: {
    fontSize: 14,
    color: '#888888',
  },
});
