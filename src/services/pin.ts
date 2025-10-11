import * as SecureStore from "expo-secure-store";

const PIN_KEY = "userPin" as const;

export async function setPin(pin: string): Promise<void> {
  if (!/^\d{4}$/.test(pin)) throw new Error("PIN must be 4 digits");
  await SecureStore.setItemAsync(PIN_KEY, pin, {
    keychainAccessible: SecureStore.WHEN_UNLOCKED,
  });
}

export async function getPin(): Promise<string | null> {
  const v = await SecureStore.getItemAsync(PIN_KEY);
  return v ?? null;
}

export async function verifyPin(pin: string): Promise<boolean> {
  if (!/^\d{4}$/.test(pin)) return false;
  const saved = await getPin();
  return !!saved && saved === pin;
}

export async function clearPin(): Promise<void> {
  await SecureStore.deleteItemAsync(PIN_KEY);
}


