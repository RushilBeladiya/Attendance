import { useTheme } from "@/src/context";
import React, { FC } from "react";
import { Modal, Pressable, StyleSheet, Text, View } from "react-native";

interface BiometricEnableModalProps {
  visible: boolean;
  onNever: () => void;
  onLater: () => void;
  onEnable: () => void;
}

export const BiometricEnableModal: FC<BiometricEnableModalProps> = ({
  visible,
  onNever,
  onLater,
  onEnable,
}) => {
  const { theme, isDark } = useTheme();
  return (
    <Modal visible={visible} transparent animationType="fade">
      <View
        style={[
          styles.overlay,
          { backgroundColor: isDark ? "rgba(0,0,0,0.8)" : "rgba(0,0,0,0.6)" },
        ]}
      >
        <View style={[styles.container, { backgroundColor: theme.background }]}>
          <Text style={[styles.title, { color: theme.text }]}>
            Enable Biometric Login
          </Text>
          <Text style={[styles.subtitle, { color: theme.text }]}>
            Would you like to enable biometic authentication for faster and
            secure login?
          </Text>

          <View style={styles.buttonRow}>
            <Pressable style={styles.button} onPress={onNever}>
              <Text style={[styles.buttonText, { color: theme.text }]}>
                Never
              </Text>
            </Pressable>
            <Pressable style={styles.button} onPress={onLater}>
              <Text style={[styles.buttonText, { color: theme.text }]}>
                Later
              </Text>
            </Pressable>
            <Pressable
              style={[
                styles.button,
                { backgroundColor: theme.primary, borderColor: theme.white },
              ]}
              onPress={onEnable}
            >
              <Text style={[styles.buttonText, { color: theme.white }]}>
                Enable
              </Text>
            </Pressable>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.6)",
    justifyContent: "center",
    alignItems: "center",
  },
  container: {
    backgroundColor: "white",
    borderRadius: 12,
    padding: 20,
    width: "85%",
    alignItems: "center",
  },
  title: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 8,
    textAlign: "center",
  },
  subtitle: {
    fontSize: 14,
    color: "gray",
    marginBottom: 20,
    textAlign: "center",
  },
  buttonRow: {
    flexDirection: "row",
    gap: 10,
    width: "100%",
    justifyContent: "space-between",
  },
  button: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#ccc",
    alignItems: "center",
  },
  primary: {
    backgroundColor: "#007AFF",
    borderColor: "#007AFF",
  },
  buttonText: {
    fontSize: 15,
    fontWeight: "600",
  },
});
