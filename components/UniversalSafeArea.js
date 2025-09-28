import React from 'react';
import { View, SafeAreaView, StyleSheet } from 'react-native';
import { isWeb, webStyles } from '../utils/platform';

// Универсальный SafeArea для всех платформ
export default function UniversalSafeArea({ children, style }) {
  if (isWeb) {
    return (
      <View style={[styles.webContainer, webStyles.container, style]}>
        {children}
      </View>
    );
  }
  
  return (
    <SafeAreaView style={[styles.container, style]}>
      {children}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  webContainer: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    width: '100%',
  },
});