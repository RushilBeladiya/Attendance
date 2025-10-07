import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const HolidaysScreen = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Holidays</Text>
      <Text>This is the Holidays screen where you can view holiday information.</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
  },
});

export default HolidaysScreen;