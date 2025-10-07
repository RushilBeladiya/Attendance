import { Redirect, Stack } from "expo-router";
import { useAuth } from "../../contexts/AuthContext";

export default function AuthLayout() {
  const { isAuthenticated } = useAuth();

  // If already authenticated, redirect to main app
  if (isAuthenticated) {
    return <Redirect href="/(drawer)/holidays" />;
  }

  return (
    <Stack
      screenOptions={{
        headerShown: false,
      }}
    />
  );
}
