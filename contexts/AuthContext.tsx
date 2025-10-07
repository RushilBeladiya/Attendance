import { router, useRootNavigationState, useSegments } from "expo-router";
import React, { createContext, useContext, useEffect, useState } from "react";

type AuthContextType = {
  signIn: () => Promise<void>;
  signOut: () => Promise<void>;
  isAuthenticated: boolean;
};

const AuthContext = createContext<AuthContextType | null>(null);

// This hook protects the routes and handles navigation
function useProtectedRoute(isAuthenticated: boolean) {
  const segments = useSegments();
  const navigationState = useRootNavigationState();

  useEffect(() => {
    if (!navigationState?.key) return;

    const inAuthGroup = segments[0] === "(drawer)";

    if (!isAuthenticated && inAuthGroup) {
      // Redirect to login if not authenticated
      router.replace("/(auth)/login");
    } else if (isAuthenticated && !inAuthGroup) {
      // Redirect to home if authenticated
      router.replace("/(drawer)/(tabs)/attendance");
    }
  }, [isAuthenticated, segments, navigationState?.key]);
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useProtectedRoute(isAuthenticated);

  const signIn = async () => {
    setIsAuthenticated(true);
    router.replace("/(drawer)/(tabs)/profile");
  };

  const signOut = async () => {
    setIsAuthenticated(false);
    router.replace("/(auth)/login");
  };

  return (
    <AuthContext.Provider value={{ signIn, signOut, isAuthenticated }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
