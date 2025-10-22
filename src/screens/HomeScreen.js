import React from 'react';
import { View, Text } from 'react-native';

export default function HomeScreen() {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text style={{ fontSize: 18, fontWeight: 'bold' }}>Bem-vindo ao nosso App!</Text>
      <Text>Use o menu lateral para navegar pelas páginas.</Text>
    </View>
  );
}

