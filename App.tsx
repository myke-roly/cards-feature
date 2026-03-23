import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { CardsScreen } from './src/screens/CardsScreen';

export default function App() {
  return (
    <>
      <StatusBar style="dark" />
      <CardsScreen />
    </>
  );
}
