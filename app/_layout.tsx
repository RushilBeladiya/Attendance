import { Stack } from "expo-router";
import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";

export default function RootLayout() {
  return (
    <>
      <SafeAreaView
        edges={["top", "left", "right", "bottom"]}
        style={{ backgroundColor: "#031f35ff", flex: 1 }}
      >
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="(drawer)" />
        </Stack>
      </SafeAreaView>
    </>
  );
}
