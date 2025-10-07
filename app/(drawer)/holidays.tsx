import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const HolidaysScreen = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Holidays</Text>
      <Text style={styles.description}>This is the Holidays screen.</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f8f9fa',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  description: {
    fontSize: 16,
    color: '#6c757d',
  },
});

export default HolidaysScreen;