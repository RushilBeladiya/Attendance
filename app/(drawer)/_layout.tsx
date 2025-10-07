import { Ionicons } from "@expo/vector-icons";
import { useTheme } from "@react-navigation/native";
import { Drawer } from "expo-router/drawer";
import { useAuth } from "../../contexts/AuthContext";

export default function DrawerLayout() {
  const { colors } = useTheme();
  const { signOut } = useAuth();

  return (
    <Drawer
      screenOptions={{
        headerStyle: {
          backgroundColor: colors.card,
        },
        headerTintColor: colors.text,
        drawerActiveTintColor: colors.primary,
        drawerStyle: {
          backgroundColor: colors.background,
        },
      }}
    >
      <Drawer.Screen
        name="(tabs)"
        options={{
          headerShown: false,
          drawerLabel: "Home",
          drawerIcon: ({ color }) => (
            <Ionicons name="home-outline" size={22} color={color} />
          ),
        }}
      />
      <Drawer.Screen
        name="holiday"
        options={{
          title: "Holidays",
          drawerLabel: "Holidays",
          drawerIcon: ({ color }) => (
            <Ionicons name="calendar-outline" size={22} color={color} />
          ),
        }}
      />
      <Drawer.Screen
        name="settings"
        options={{
          title: "Settings",
          drawerLabel: "Settings",
          drawerIcon: ({ color }) => (
            <Ionicons name="settings-outline" size={22} color={color} />
          ),
        }}
      />
      <Drawer.Screen
        name="logout"
        options={{
          drawerLabel: "Logout",
          drawerIcon: ({ color }) => (
            <Ionicons name="log-out-outline" size={22} color={color} />
          ),
        }}
      />
    </Drawer>
  );
}
