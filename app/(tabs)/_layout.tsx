import { Tabs } from 'expo-router';
import React from 'react';
import { Image, StyleSheet } from 'react-native';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarStyle: {
          backgroundColor: '#6b6b6b',
          borderTopWidth: 8,
          borderTopColor: '#000000',
          height: 70,
          paddingTop: 5,
          shadowColor: '#00000085',
          shadowOffset: {
            width: 0,
            height: -10,
          },
          shadowOpacity: 1,
          shadowRadius: 30,
          elevation: 5,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Componentes 1',
          headerShown: false,
          tabBarIcon: () => (
            <Image
              style={s.iconTab}
              source={require('@/assets/images/icone1.png')}
            />
          ),
        }}
      />

      <Tabs.Screen
        name="explore"
        options={{
          title: 'Componentes 2',
          headerShown: false,
          tabBarIcon: () => (
            <Image
              style={s.iconTab}
              source={require('@/assets/images/icone2.png')}
            />
          ),
        }}
      />

      <Tabs.Screen
        name="tela3"
        options={{
          title: 'Componentes 3',
          headerShown: false,
          tabBarIcon: () => (
            <Image
              style={s.iconTab}
              source={require('@/assets/images/icone3.png')}
            />
          ),
        }}
      />
    </Tabs>
  );
}

const s = StyleSheet.create({
  iconTab: {
    width: 30,
    height: 30,
    color: '#fff',
  },
});
