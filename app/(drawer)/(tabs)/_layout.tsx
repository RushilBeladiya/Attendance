import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";
import React from "react";
import { StyleSheet } from "react-native";

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarIcon: ({ focused, color, size }) => {
          let iconName: keyof typeof Ionicons.glyphMap = "home";

          if (route.name === "home") {
            iconName = focused ? "home-sharp" : "home-outline";
          } else if (route.name === "attendance") {
            iconName = focused ? "calendar-sharp" : "calendar-outline";
          } else if (route.name === "users") {
            iconName = focused ? "people-sharp" : "people-outline";
          } else if (route.name === "profile") {
            iconName = focused ? "person-sharp" : "person-outline";
          } else if (route.name === "reports") {
            iconName = focused ? "bar-chart-sharp" : "bar-chart-outline";
          }

          return (
            <Ionicons name={iconName} size={focused ? 26 : 24} color={color} />
          );
        },
        tabBarActiveTintColor: "#2196F3",
        tabBarInactiveTintColor: "#95a5a6",
        tabBarStyle: styles.tabBar,
        tabBarLabelStyle: styles.tabBarLabel,
        tabBarItemStyle: styles.tabBarItem,
      })}
    >
      <Tabs.Screen
        name="home"
        options={{
          title: "Home",
        }}
      />
      <Tabs.Screen
        name="attendance"
        options={{
          title: "Attendance",
        }}
      />
      <Tabs.Screen
        name="reports"
        options={{
          title: "Reports",
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    height: 75,
    paddingTop: 8,
    backgroundColor: "#ffffff",
    borderTopWidth: 1,
    borderTopColor: "#f0f0f0",
  },
  tabBarLabel: {
    fontSize: 11,
    fontWeight: "600",
    letterSpacing: 0.2,
  },
  tabBarItem: {
    paddingVertical: 4,
  },
});
