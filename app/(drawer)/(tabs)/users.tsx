import React from "react";
import { SafeAreaView, StyleSheet, Text } from "react-native";

export default function UserScreen() {
  return (
    <SafeAreaView style={styles.screen}>
      <Text style={styles.text}>👤 User Screen</Text>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#5D4142",
    justifyContent: "center",
    alignItems: "center",
  },
  text: {
    fontSize: 24,
    color: "#fff",
    fontWeight: "bold",
  },
});
