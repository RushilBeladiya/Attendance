import { useTheme, useToast } from "@/src/context";
import { colors } from "@/src/theme";
import React, { FC, useState } from "react";
import { Modal, Pressable, StyleSheet, Text, View } from "react-native";
import { CustomTextInput } from "../CustomTextInput";

interface PinSetupModalProps {
  visible: boolean;
  onCancel: () => void;
  onComplete: (pin: string) => void;
}

export const PinSetupModal: FC<PinSetupModalProps> = ({
  visible,
  onCancel,
  onComplete,
}) => {
  const { showToast } = useToast();
  const { theme, isDark } = useTheme();
  const [pin, setPin] = useState("");
  const [confirmPin, setConfirmPin] = useState("");
  const [error, setError] = useState("");

  const handleConfirm = () => {
    if (pin.length !== 4 || confirmPin.length !== 4) {
      setError("Please enter 4-digit PIN");
      showToast({ message: "Please enter 4-digit PIN", type: "error" });
      return;
    }
    if (pin !== confirmPin) {
      setError("PINs do not match");
      showToast({ message: "PINs do not match", type: "error" });
      return;
    }
    setError("");
    showToast({ message: "PIN set successfully!", type: "success" });
    onComplete(pin);
    setPin("");
    setConfirmPin("");
  };

  const handleClose = () => {
    setPin("");
    setConfirmPin("");
    setError("");
    onCancel();
  };

  return (
    <Modal visible={visible} transparent animationType="fade">
      <View
        style={[
          styles.overlay,
          { backgroundColor: isDark ? "rgba(0,0,0,0.8)" : "rgba(0,0,0,0.5)" },
        ]}
      >
        <View style={[styles.container, { backgroundColor: theme.background }]}>
          <Text style={[styles.title, { color: theme.text }]}>
            Set a 4-digit PIN
          </Text>
          <Text
            style={[
              styles.info,
              { color: isDark ? colors.white : colors.secondary },
            ]}
          >
            PIN is required for biometric authentication.
          </Text>

          <CustomTextInput
            value={pin}
            onChangeValue={(value) => {
              setPin(value.replace(/\D/g, "").slice(0, 4));
              setError("");
            }}
            placeholder="Enter PIN"
            inputProps={{
              keyboardType: "number-pad",
              secureTextEntry: true,
              maxLength: 4,
            }}
            error={error && pin.length !== 4 ? error : undefined}
          />

          <CustomTextInput
            value={confirmPin}
            onChangeValue={(value) => {
              setConfirmPin(value.replace(/\D/g, "").slice(0, 4));
              setError("");
            }}
            placeholder="Confirm PIN"
            inputProps={{
              keyboardType: "number-pad",
              secureTextEntry: true,
              maxLength: 4,
            }}
            error={error && confirmPin.length !== 4 ? error : undefined}
          />

          {error ? (
            <Text style={[styles.error, { color: theme.error }]}>{error}</Text>
          ) : null}

          <View style={styles.buttonRow}>
            <Pressable
              style={[
                styles.button,
                styles.secondary,
                { borderColor: theme.primary },
              ]}
              onPress={handleClose}
            >
              <Text style={[styles.secondaryText, { color: theme.text }]}>
                Cancel
              </Text>
            </Pressable>
            <Pressable
              style={[
                styles.button,
                styles.primary,
                { backgroundColor: theme.primary },
              ]}
              onPress={handleConfirm}
            >
              <Text style={[styles.primaryText, { color: theme.white }]}>
                Confirm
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
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  container: {
    backgroundColor: "white",
    borderRadius: 12,
    padding: 20,
    width: "90%",
  },
  title: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 16,
    textAlign: "center",
  },
  info: {
    fontSize: 13,
    marginBottom: 16,
    textAlign: "center",
  },
  error: {
    color: "#D32F2F",
    fontSize: 13,
    marginBottom: 8,
    textAlign: "center",
  },
  buttonRow: {
    flexDirection: "row",
    justifyContent: "flex-end",
    marginTop: 12,
    gap: 10,
  },
  button: {
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    minWidth: 80,
    alignItems: "center",
  },
  primary: {
    backgroundColor: "#007AFF",
  },
  primaryText: {
    color: "white",
    fontWeight: "600",
  },
  secondary: {
    backgroundColor: "transparent",
    borderWidth: 1,
  },
  secondaryText: {
    fontWeight: "600",
  },
});
