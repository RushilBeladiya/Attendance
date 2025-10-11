import * as LocalAuthentication from "expo-local-authentication";
import * as SecureStore from "expo-secure-store";
import {
  getStoreValue,
  removeStoreValue,
  setStoreValue,
} from "../utils/storage";

export type BiometricType = "fingerprint" | "face" | "iris" | "unknown";

export interface SavedCredentials {
  email: string;
  password: string;
}

export interface BiometricStatus {
  hardwareAvailable: boolean;
  enrolled: boolean;
  supportedTypes: BiometricType[];
  enabled: boolean;
}

const BIOMETRIC_ENABLED_KEY = "biometricEnabled" as const;
const BIOMETRIC_CREDENTIALS_KEY = "biometricCredentials" as const;

export async function getBiometricStatus(): Promise<BiometricStatus> {
  const [hardwareAvailable, enrolled, types] = await Promise.all([
    LocalAuthentication.hasHardwareAsync(),
    LocalAuthentication.isEnrolledAsync(),
    LocalAuthentication.supportedAuthenticationTypesAsync(),
  ]);

  const supportedTypes: BiometricType[] = types.map((t) => {
    switch (t) {
      case LocalAuthentication.AuthenticationType.FINGERPRINT:
        return "fingerprint";
      case LocalAuthentication.AuthenticationType.FACIAL_RECOGNITION:
        return "face";
      case LocalAuthentication.AuthenticationType.IRIS:
        return "iris";
      default:
        return "unknown";
    }
  });

  const enabled =
    getStoreValue({ key: BIOMETRIC_ENABLED_KEY as any }) === "true";

  return { hardwareAvailable, enrolled, supportedTypes, enabled };
}

export async function enableBiometrics(
  credentials: SavedCredentials
): Promise<boolean> {
  try {
    await SecureStore.setItemAsync(
      BIOMETRIC_CREDENTIALS_KEY,
      JSON.stringify(credentials),
      { keychainAccessible: SecureStore.WHEN_UNLOCKED }
    );
    setStoreValue({ key: BIOMETRIC_ENABLED_KEY as any, value: "true" });
    return true;
  } catch {
    return false;
  }
}

export function setBiometricEnabled(enabled: boolean): void {
  if (enabled) {
    setStoreValue({ key: BIOMETRIC_ENABLED_KEY as any, value: "true" });
  } else {
    removeStoreValue({ key: BIOMETRIC_ENABLED_KEY as any });
  }
}

export async function disableBiometrics(): Promise<void> {
  try {
    await SecureStore.deleteItemAsync(BIOMETRIC_CREDENTIALS_KEY);
  } finally {
    removeStoreValue({ key: BIOMETRIC_ENABLED_KEY as any });
  }
}

export async function authenticateWithBiometrics(
  promptMessage = "Authenticate"
) {
  const result = await LocalAuthentication.authenticateAsync({ promptMessage });
  return result.success;
}

export async function readSavedCredentials(): Promise<SavedCredentials | null> {
  const raw = await SecureStore.getItemAsync(BIOMETRIC_CREDENTIALS_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as SavedCredentials;
  } catch {
    return null;
  }
}
