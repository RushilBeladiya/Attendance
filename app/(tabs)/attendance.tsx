import AttendanceScreen from "@/src/features/tabs/attendance/AttendanceScreen";
import { useFocusEffect } from "@react-navigation/native";
import { Stack } from "expo-router";
import React, { useCallback } from "react";
import { BackHandler } from "react-native";

export default function AttendanceRoute() {
  // Exit app on Android back from auth screens
  useFocusEffect(
    useCallback(() => {
      const sub = BackHandler.addEventListener("hardwareBackPress", () => {
        BackHandler.exitApp();
        return true;
      });
      return () => sub.remove();
    }, [])
  );
  return (
    <>
      <Stack.Screen options={{ headerShown: false, gestureEnabled: false }} />
      <AttendanceScreen />
    </>
  );
}
