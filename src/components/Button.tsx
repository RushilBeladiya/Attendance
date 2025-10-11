import React, { FC, ReactNode } from "react";
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  TextStyle,
  View,
  ViewStyle,
} from "react-native";
import { useTheme } from "../context";
import { colors, themedColors } from "../theme";
import { isTrue } from "../utils/helper";

type ButtonType =
  | "secondary"
  | "primary"
  | "secondary_with_border"
  | "action_with_cancel"
  | "danger_with_border"
  | "danger"
  | "disable"
  | "text"
  | "custom";

interface ButtonStyleProps {
  backgroundColor: string;
  borderColor: string;
  textColor: string;
  loadingColor: string;
}

export interface ButtonProps {
  onPress?: () => void;
  onSecondaryPress?: () => void;
  title?: string;
  secondaryTitle?: string;
  loading?: boolean;
  secondaryLoading?: boolean;
  disable?: boolean;
  style?: ViewStyle;
  secondaryStyle?: ViewStyle;
  primaryStyle?: ViewStyle;
  type?: ButtonType;
  rightContent?: ReactNode;
  textStyle?: TextStyle;
  backgroundColor?: keyof typeof themedColors.light;
  width?: number;
  visible?: boolean;
}

export const Button: FC<ButtonProps> = ({
  onPress = () => {},
  onSecondaryPress = () => {},
  title = "",
  secondaryTitle = "Cancel",
  disable = false,
  loading = false,
  secondaryLoading = false,
  style,
  type = "primary",
  rightContent,
  secondaryStyle,
  primaryStyle,
  textStyle,
  backgroundColor,
  width = 50,
  visible = true,
}) => {
  if (!isTrue(visible)) return null;

  const { theme } = useTheme();

  const typeWiseStyle: Partial<Record<ButtonType, ButtonStyleProps>> = {
    secondary: {
      backgroundColor: theme.secondary,
      borderColor: theme.secondary,
      textColor: colors?.white || "#FFFFFF",
      loadingColor: colors?.white || "#FFFFFF",
    },
    secondary_with_border: {
      backgroundColor: "transparent",
      borderColor: theme.secondary,
      textColor: theme.secondary,
      loadingColor: theme.secondary,
    },
    primary: {
      backgroundColor: theme?.primary,
      borderColor: theme.primary,
      textColor: colors?.white || "#FFFFFF",
      loadingColor: colors?.white || "#FFFFFF",
    },
    danger_with_border: {
      backgroundColor: "transparent",
      borderColor: colors?.danger || "#FF3B30",
      textColor: colors?.danger || "#FF3B30",
      loadingColor: colors?.danger || "#FF3B30",
    },
    danger: {
      backgroundColor: colors?.danger || "#FF3B30",
      borderColor: colors?.danger || "#FF3B30",
      textColor: colors?.white || "#FFFFFF",
      loadingColor: colors?.white || "#FFFFFF",
    },
    disable: {
      backgroundColor: colors?.gray500 || "#999999",
      borderColor: colors?.gray500 || "#999999",
      textColor: colors?.white || "#FFFFFF",
      loadingColor: colors?.white || "#FFFFFF",
    },
    text: {
      backgroundColor: "transparent",
      borderColor: "transparent",
      textColor: theme.primary,
      loadingColor: theme.primary,
    },
  };

  const buttonDetails = typeWiseStyle[type] || typeWiseStyle.primary;

  const handleButtonContent = () => {
    switch (type) {
      case "primary":
      case "secondary":
      case "secondary_with_border":
      case "danger_with_border":
      case "danger":
      case "disable":
      case "text":
        return (
          <Pressable
            onPress={onPress}
            disabled={disable || loading}
            style={[
              styles.container,
              {
                backgroundColor: buttonDetails?.backgroundColor,
                borderColor: buttonDetails?.borderColor,
                width: `${width}%`,
              },
              backgroundColor &&
                theme[backgroundColor] && {
                  backgroundColor: theme[backgroundColor],
                },
              style,
            ]}
          >
            {loading && (
              <ActivityIndicator
                color={buttonDetails?.loadingColor}
                size="small"
              />
            )}
            {!loading && rightContent && rightContent}
            <Text
              style={[
                styles.text,
                { color: buttonDetails?.textColor },
                textStyle,
              ]}
            >
              {title}
            </Text>
          </Pressable>
        );
      case "custom":
        return (
          <Pressable
            onPress={onPress}
            disabled={disable || loading}
            style={[
              styles.container,
              {
                borderWidth: 0,
              },
              backgroundColor &&
                theme[backgroundColor] && {
                  backgroundColor: theme[backgroundColor],
                },
              style,
            ]}
          >
            {loading && (
              <ActivityIndicator
                color={buttonDetails?.loadingColor}
                size="small"
              />
            )}
            {!loading && rightContent && rightContent}
            <Text style={[styles.text, textStyle]}>{title}</Text>
          </Pressable>
        );
      case "action_with_cancel":
        const secondaryButtonDetails = typeWiseStyle["secondary_with_border"];
        const primaryButtonDetails = typeWiseStyle["secondary"];

        return (
          <View style={[styles.actionWithCancelContainer, style]}>
            <Pressable
              onPress={onSecondaryPress}
              disabled={disable || secondaryLoading}
              style={[
                styles.container,
                {
                  width: "48%",
                  backgroundColor: secondaryButtonDetails?.backgroundColor,
                  borderColor: secondaryButtonDetails?.borderColor,
                },
                secondaryStyle,
              ]}
            >
              {secondaryLoading && (
                <ActivityIndicator
                  color={secondaryButtonDetails?.loadingColor}
                  size="small"
                />
              )}
              {!secondaryLoading && rightContent && rightContent}
              <Text
                style={[
                  styles.text,
                  { color: secondaryButtonDetails?.textColor },
                ]}
              >
                {secondaryTitle}
              </Text>
            </Pressable>
            <Pressable
              onPress={onPress}
              disabled={disable || loading}
              style={[
                styles.container,
                {
                  width: "48%",
                  backgroundColor: primaryButtonDetails?.backgroundColor,
                  borderColor: primaryButtonDetails?.borderColor,
                },
                primaryStyle,
              ]}
            >
              {loading && (
                <ActivityIndicator
                  color={primaryButtonDetails?.loadingColor}
                  size="small"
                />
              )}
              {!loading && rightContent && rightContent}
              <Text
                style={[
                  styles.text,
                  { color: primaryButtonDetails?.textColor },
                  textStyle,
                ]}
              >
                {title}
              </Text>
            </Pressable>
          </View>
        );

      default:
        return null;
    }
  };

  return <View>{handleButtonContent()}</View>;
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 12,
    borderRadius: 10,
    borderWidth: 1,
    gap: 8,
  },
  actionWithCancelContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 10,
  },
  text: {
    fontSize: 16,
    fontWeight: "600",
    textAlign: "center",
  },
});
