import { EvilIcons } from "@expo/vector-icons";
import React, { FC, useState } from "react";
import {
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  TextInputProps,
  View,
  ViewStyle,
} from "react-native";

interface CustomTextInputProps {
  value?: string;
  onChangeValue?: (value: string) => void;
  inputProps?: TextInputProps;
  label?: string;
  placeholder?: string;
  required?: boolean;
  leftIconName?: keyof typeof EvilIcons.glyphMap;
  rightIconName?: keyof typeof EvilIcons.glyphMap;
  error?: string;
  containerStyle?: ViewStyle;
}

export const CustomTextInput: FC<CustomTextInputProps> = ({
  value,
  onChangeValue = () => {},
  inputProps,
  label = "",
  placeholder = "",
  required = false,
  leftIconName,
  rightIconName,
  error,
  containerStyle,
}) => {
  const [showPassword, setShowPassword] = useState<boolean>(false);

  const handleHeaderContent = () => {
    if (!label) return null;

    return (
      <View style={{ flexDirection: "row", gap: 2, marginBottom: 6 }}>
        <Text style={styles.label}>{label}</Text>
        {required && <Text style={styles.required}>*</Text>}
      </View>
    );
  };

  const handleLeftContent = () => {
    if (!leftIconName) return null;

    return (
      <View style={styles.iconContainer}>
        <EvilIcons name={leftIconName} size={24} color="#666" />
      </View>
    );
  };

  const handleRightContent = () => {
    if (rightIconName) {
      return (
        <Pressable style={styles.iconContainer}>
          <EvilIcons name={rightIconName} size={24} color="#666" />
        </Pressable>
      );
    }

    return (
      <Pressable
        onPress={() => setShowPassword(!showPassword)}
        style={styles.iconContainer}
      >
        <EvilIcons
          name={showPassword ? "eye" : "lock"}
          size={24}
          color="#666"
        />
      </Pressable>
    );
  };

  const handleFooterContent = () => {
    if (!error) return null;
    return <Text style={styles.errorText}>{error}</Text>;
  };

  const visibleHeaderContent = !!label;
  const visibleLeftContent = !!leftIconName;
  const visibleRightContent = !!rightIconName || true;
  const visibleFooterContent = !!error;

  return (
    <View style={[styles.container, containerStyle]}>
      {visibleHeaderContent && handleHeaderContent()}

      <View style={[styles.mainContainer, error && styles.errorBorder]}>
        {visibleLeftContent && handleLeftContent()}

        <View style={styles.centerContainer}>
          <TextInput
            placeholder={placeholder}
            onChangeText={onChangeValue}
            value={value}
            secureTextEntry={!showPassword}
            autoCapitalize="none"
            style={styles.inputStyle}
            placeholderTextColor="#999"
            {...inputProps}
          />
        </View>

        {visibleRightContent && handleRightContent()}
      </View>

      {visibleFooterContent && handleFooterContent()}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: 7,
  },
  mainContainer: {
    flexDirection: "row",
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    backgroundColor: "white",
    alignItems: "center",
  },
  errorBorder: {
    borderColor: "red",
  },
  centerContainer: {
    flex: 1,
    minHeight: 45,
    justifyContent: "center",
  },
  iconContainer: {
    width: 45,
    height: 45,
    justifyContent: "center",
    alignItems: "center",
  },
  inputStyle: {
    padding: 12,
    fontSize: 16,
    color: "#333",
  },
  label: {
    fontSize: 16,
    fontWeight: "500",
    color: "#333",
  },
  required: {
    color: "red",
  },
  errorText: {
    marginTop: 4,
    fontSize: 12,
    color: "red",
  },
});
