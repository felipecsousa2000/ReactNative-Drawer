import React from 'react';
import { View, Text } from 'react-native';

export default function ContatoScreen() {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text style={{ fontSize: 18, fontWeight: 'bold' }}>Entre em Contato</Text>
      <Text>Email: contato@meuapp.com</Text>
      <Text>Telefone: (11) 99999-9999</Text>
    </View>
  );
}

