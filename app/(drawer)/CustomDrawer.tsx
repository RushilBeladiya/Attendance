import { Ionicons } from "@expo/vector-icons";
import React from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

interface DrawerProps {
  onNavigate: (path: string) => void;
  onClose: () => void;
}

export default function CustomDrawer({ onNavigate, onClose }: DrawerProps) {
  return (
    <View style={styles.drawerContainer}>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        {/* Header Section */}
        <View style={styles.header}>
          <View style={styles.avatarContainer}>
            <Ionicons name="person-circle" size={90} color="#2196F3" />
          </View>
          <Text style={styles.name}>John Doe</Text>
        </View>

        {/* Main Menu Section */}
        <View style={styles.menuSection}>
          <DrawerItem
            icon="settings-outline"
            label="Settings"
            onPress={() => {
              onNavigate("/settings");
              onClose();
            }}
          />
          <DrawerItem
            icon="calendar-outline"
            label="Holiday Calendar"
            onPress={() => {
              onNavigate("/holiday");
              onClose();
            }}
          />
          <DrawerItem
            icon="time-outline"
            label="Leave Approval"
            onPress={() => {
              onNavigate("/leave-approve");
              onClose();
            }}
          />
          <DrawerItem
            icon="document-text-outline"
            label="Generate Report"
            onPress={() => {
              onNavigate("/generate-report");
              onClose();
            }}
          />
          <DrawerItem
            icon="bar-chart-outline"
            label="Analytics Report"
            onPress={() => {
              onNavigate("/report");
              onClose();
            }}
          />
          <DrawerItem
            icon="people-outline"
            label="Team Management"
            onPress={() => {
              onNavigate("/team");
              onClose();
            }}
          />
          <DrawerItem
            icon="notifications-outline"
            label="Notifications"
            onPress={() => {
              onNavigate("/notifications");
              onClose();
            }}
          />
          <DrawerItem
            icon="log-out-outline"
            label="Logout"
            onPress={() => {
              onClose();
              console.log("Logout pressed");
              // Add your logout logic here
            }}
          />
        </View>
      </ScrollView>
    </View>
  );
}

const DrawerItem = ({
  icon,
  label,
  onPress,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  onPress: () => void;
}) => (
  <TouchableOpacity style={styles.item} onPress={onPress} activeOpacity={0.7}>
    <View style={styles.iconContainer}>
      <Ionicons name={icon} size={24} color={"#5d6d7e"} />
    </View>
    <Text style={styles.itemText}>{label}</Text>
    <Ionicons
      name="chevron-forward"
      size={16}
      color={"#aab7b8"}
      style={styles.chevron}
    />
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  drawerContainer: {
    flex: 1,
    backgroundColor: "#ffffffff",
    borderTopRightRadius: 25,
    borderBottomRightRadius: 25,
    overflow: "hidden",
  },
  container: {
    flex: 1,
  },
  header: {
    alignItems: "center",
    paddingVertical: 35,
    paddingHorizontal: 25,
    backgroundColor: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    borderBottomWidth: 1,
    borderBottomColor: "#e0e7ff",
  },
  avatarContainer: {
    marginBottom: 12,
  },
  name: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#fff",
    marginTop: 8,
    textShadowColor: "rgba(0, 0, 0, 0.1)",
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 3,
  },

  menuSection: {
    paddingTop: 25,
    paddingHorizontal: 20,
    paddingBottom: 10,
  },

  item: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 10,
    paddingHorizontal: 10,
    borderRadius: 14,
    marginBottom: 8,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: "#f8f9fe",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  logoutIconContainer: {
    backgroundColor: "#ffebee",
  },
  itemText: {
    fontSize: 16,
    flex: 1,
    color: "#2c3e50",
    fontWeight: "600",
  },
  chevron: {
    marginLeft: "auto",
  },
});
