import React from 'react';
import { View, Text } from 'react-native';

export default function SobreScreen() {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text style={{ fontSize: 18, fontWeight: 'bold' }}>Sobre o App</Text>
      <Text style={{fontSize: 12, textAlign: 'justify'}}>Este aplicativo foi criado como exemplo do uso do Drawer Navigator.</Text>
      <Text style={{fontSize: 12, textAlign: 'justify'}}>Ideal para aprender navegação entre telas no React Native.</Text>
    </View>
  );
}

