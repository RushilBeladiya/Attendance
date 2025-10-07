import { Ionicons } from "@expo/vector-icons";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import React from "react";
import AttendanceScreen from "../features/tabs/attendance/AttendanceScreen";
import HomeScreen from "../features/tabs/home/HomeScreen";
import ProfileScreen from "../features/tabs/profile/ProfileScreen";
import UsersScreen from "../features/tabs/users/UsersScreen";

const Tab = createBottomTabNavigator();

const TabNavigator = () => {
  const userRole = "admin"; // Get this from your auth state

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;

          if (route.name === "Home") {
            iconName = focused ? "home" : "home-outline";
          } else if (route.name === "Attendance") {
            iconName = focused
              ? "checkmark-circle"
              : "checkmark-circle-outline";
          } else if (route.name === "Profile") {
            iconName = focused ? "person" : "person-outline";
          } else if (route.name === "Users") {
            iconName = focused ? "people" : "people-outline";
          }

          return <Ionicons />;
        },
        tabBarActiveTintColor: "tomato",
        tabBarInactiveTintColor: "gray",
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Attendance" component={AttendanceScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
      {userRole === "admin" && (
        <Tab.Screen name="Users" component={UsersScreen} />
      )}
    </Tab.Navigator>
  );
};

export default TabNavigator;
