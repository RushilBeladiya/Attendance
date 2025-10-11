import React from "react";
import { StyleSheet, Text, View } from "react-native";

export default function AttendanceScreen() {
  return (
    <View style={styles.screen}>
      <Text style={styles.text}>🏠 Attendance Screen</Text>
    </View>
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
