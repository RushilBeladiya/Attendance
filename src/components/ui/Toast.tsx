import { Ionicons } from "@expo/vector-icons";
import React, { FC, useEffect, useState } from "react";
import {
  Animated,
  Pressable,
  StyleSheet,
  Text,
  View,
  ViewStyle,
} from "react-native";

export type ToastTypes = "success" | "error" | "info" | "warning";

export interface ToastStateProp {
  show: boolean;
  type: ToastTypes;
  message: string;
}

type ToastVisualConfig = {
  icon: keyof typeof Ionicons.glyphMap;
  backgroundColor: string;
  borderColor: string;
  iconColor: string;
  textColor: string;
  iconBackgroundColor: string;
};

export const toastConfig: Record<ToastTypes, ToastVisualConfig> = {
  success: {
    icon: "checkmark-circle",
    backgroundColor: "#f0fdf4",
    borderColor: "#bbf7d0",
    iconColor: "#16a34a",
    textColor: "#15803d",
    iconBackgroundColor: "#dcfce7",
  },
  info: {
    icon: "information-circle",
    backgroundColor: "#f0f9ff",
    borderColor: "#bae6fd",
    iconColor: "#0ea5e9",
    textColor: "#0369a1",
    iconBackgroundColor: "#e0f2fe",
  },
  warning: {
    icon: "warning",
    backgroundColor: "#fffbeb",
    borderColor: "#fed7aa",
    iconColor: "#d97706",
    textColor: "#b45309",
    iconBackgroundColor: "#fef3c7",
  },
  error: {
    icon: "close-circle",
    backgroundColor: "#fef2f2",
    borderColor: "#fecaca",
    iconColor: "#dc2626",
    textColor: "#b91c1c",
    iconBackgroundColor: "#fee2e2",
  },
};

interface ToastProps {
  message: string;
  duration?: number;
  onClose: () => void;
  type: ToastTypes;
  style?: ViewStyle;
  animationDuration?: number;
  slideDistance?: number;
  config?: typeof toastConfig;
}

export const Toast: FC<ToastProps> = ({
  message,
  type,
  duration = 4000,
  onClose,
  style,
  animationDuration = 300,
  slideDistance = 100,
  config = toastConfig,
}) => {
  const [fadeAnim] = useState(new Animated.Value(0));
  const [slideAnim] = useState(new Animated.Value(-slideDistance));

  const currentConfig = config[type];

  useEffect(() => {
    // Show animation
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: animationDuration,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: animationDuration,
        useNativeDriver: true,
      }),
    ]).start();

    // Auto hide timer
    const timer = setTimeout(() => {
      hideToast();
    }, duration);

    return () => clearTimeout(timer);
  }, [fadeAnim, slideAnim, duration, animationDuration, slideDistance]);

  const hideToast = () => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: animationDuration,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: -slideDistance * 3,
        duration: animationDuration,
        useNativeDriver: true,
      }),
    ]).start(() => onClose());
  };

  const handleClose = () => {
    hideToast();
  };

  return (
    <Animated.View
      style={[
        styles.container,
        {
          borderColor: currentConfig.borderColor,
          backgroundColor: currentConfig.backgroundColor,
          opacity: fadeAnim,
          transform: [{ translateY: slideAnim }],
          shadowColor: currentConfig.iconColor,
          shadowOffset: {
            width: 0,
            height: 2,
          },
          shadowOpacity: 0.1,
          shadowRadius: 8,
          elevation: 4,
        },
        style,
      ]}
    >
      <View style={styles.content}>
        <View style={styles.leftSection}>
          <View
            style={[
              styles.iconContainer,
              { backgroundColor: currentConfig.iconBackgroundColor },
            ]}
          >
            <Ionicons
              name={currentConfig.icon}
              size={20}
              color={currentConfig.iconColor}
            />
          </View>
          <Text
            style={[styles.messageText, { color: currentConfig.textColor }]}
            numberOfLines={3}
          >
            {message}
          </Text>
        </View>

        <Pressable
          onPress={handleClose}
          style={styles.closeButton}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          <Ionicons name="close" size={18} color={currentConfig.iconColor} />
        </Pressable>
      </View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: 12,
    marginHorizontal: 20,
    marginTop: 50,
    borderWidth: 1,
    paddingVertical: 12,
    paddingHorizontal: 16,
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    alignSelf: "center",
    zIndex: 9999,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  content: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  leftSection: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
    marginRight: 8,
  },
  iconContainer: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  messageText: {
    fontSize: 14,
    fontWeight: "500",
    flex: 1,
    lineHeight: 18,
  },
  closeButton: {
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(0, 0, 0, 0.05)",
  },
});
