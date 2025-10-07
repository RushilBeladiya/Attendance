import { useAuth } from "@/contexts/AuthContext";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

const LogoutScreen = () => {
  const { signOut } = useAuth();

  const handleLogout = () => {
    signOut(); // Clear authentication state
    router.replace("/(auth)/login"); // Navigate to login screen
  };

  return (
    <View style={styles.container}>
      <Ionicons name="log-out-outline" size={100} color="#f4511e" />
      <Text style={styles.text}>Are you sure you want to logout?</Text>
      <TouchableOpacity
        style={styles.logoutButton}
        onPress={handleLogout}
        activeOpacity={0.7}
      >
        <Text style={styles.buttonText}>Logout</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
    backgroundColor: "#fff",
  },
  text: {
    fontSize: 18,
    marginVertical: 20,
    textAlign: "center",
  },
  logoutButton: {
    backgroundColor: "#f4511e",
    padding: 15,
    borderRadius: 8,
    width: "80%",
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
});

export default LogoutScreen;
