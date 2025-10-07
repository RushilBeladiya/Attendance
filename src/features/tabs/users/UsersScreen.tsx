import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const UsersScreen = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Users Screen</Text>
      <Text>This screen displays the list of users.</Text>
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
});

export default UsersScreen;