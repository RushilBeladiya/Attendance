import { MMKV } from "react-native-mmkv";
import { isString } from "./helper";

const storage = new MMKV();

type storageKey =
  | "theme"
  | "user"
  | "token"
  | "biometricPromptStatus"
  | "email"
  | "password";
export const getStoreValue = ({
  key,
  type = "string",
}: {
  key: storageKey;
  type?: "string" | "any";
}) => {
  try {
    const value = storage?.getString(key);

    if (type === "string") {
      return value;
    } else {
      return JSON.parse(value as string);
    }
  } catch (error) {
    return null;
  }
};

export const setStoreValue = ({
  key,
  value,
}: {
  key: storageKey;
  value: any;
}) => {
  try {
    const stringifyValue = isString(value) ? value : JSON.stringify(value);
    storage?.set(key, stringifyValue);
    return true;
  } catch (error) {
    return false;
  }
};

export const removeStoreValue = ({ key }: { key: storageKey }) => {
  try {
    storage?.delete(key);
    return true;
  } catch (error) {
    return false;
  }
};

export const clearStore = () => {
  try {
    storage?.clearAll();
    return true;
  } catch (error) {
    return false;
  }
};
