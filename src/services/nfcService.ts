import { Alert, Linking, Platform } from "react-native";
import NfcManager, {
  NfcEvents,
  NfcTech,
  TagEvent,
} from "react-native-nfc-manager";

export interface NfcStatus {
  isSupported: boolean;
  isEnabled: boolean;
  isReading: boolean;
}

export interface NfcTagInfo {
  id: string;
  timestamp: number;
  rawTag: any;
}

let isNfcInitialized = false;
let nfcInitializationAttempts = 0;
const MAX_INITIALIZATION_ATTEMPTS = 3;
// Store detected NFC tags history
const detectedNfcTags: NfcTagInfo[] = [];
// Flag to indicate if we're actively listening for tags
let isListeningForTags = false;

// Add a function to get detected tags
const getDetectedTags = (): NfcTagInfo[] => {
  return [...detectedNfcTags];
};

// Add a function to clear detected tags
const clearDetectedTags = (): void => {
  detectedNfcTags.length = 0;
};

const initNfc = async (): Promise<boolean> => {
  try {
    console.log("Initializing NFC...");

    // Check if we've already tried too many times
    if (nfcInitializationAttempts >= MAX_INITIALIZATION_ATTEMPTS) {
      return false;
    }

    nfcInitializationAttempts++;

    // Ensure NFC module is properly imported
    if (typeof NfcManager === "undefined" || NfcManager === null) {
      console.error("NFC Manager is not available");

      // In bridgeless mode, native modules might not be ready yet, retry after delay
      if (nfcInitializationAttempts < MAX_INITIALIZATION_ATTEMPTS) {
        return new Promise((resolve) => {
          setTimeout(async () => {
            const success = await initNfc();
            resolve(success);
          }, 1000);
        });
      }

      return false;
    }

    // Check if NFC is already initialized
    if (isNfcInitialized) {
      console.log("NFC already initialized, skipping duplicate initialization");
      return true;
    }

    try {
      // Check if NFC is supported on the device
      let isSupported;
      try {
        isSupported = await NfcManager.isSupported();
      } catch (supportError) {
        console.error("Error checking NFC support:", supportError);

        // Retry logic for bridgeless mode
        if (nfcInitializationAttempts < MAX_INITIALIZATION_ATTEMPTS) {
          return new Promise((resolve) => {
            setTimeout(async () => {
              const success = await initNfc();
              resolve(success);
            }, 1000);
          });
        }

        return false;
      }

      if (!isSupported) {
        console.log("NFC is not supported on this device");
        return false;
      }

      console.log("NFC is supported on this device");

      try {
        // Start the NFC Manager
        await NfcManager.start();
        console.log("NFC Manager started");
        isNfcInitialized = true;
        return true;
      } catch (startError: any) {
        // If error contains "already started" message, consider it successful
        if (
          startError &&
          startError.message &&
          typeof startError.message === "string" &&
          startError.message.toLowerCase().includes("already started")
        ) {
          console.log("NFC Manager was already started");
          isNfcInitialized = true;
          return true;
        }
        console.error("Error starting NFC Manager:", startError);
        return false;
      }
    } catch (error) {
      console.error("Error initializing NFC:", error);
      return false;
    }
  } catch (error) {
    console.error("Error in NFC initialization process:", error);
    return false;
  }
};

// Open NFC settings on device
const openNfcSettings = async (): Promise<boolean> => {
  try {
    if (Platform.OS === "android") {
      // On Android, directly open the NFC settings in the system settings
      const NFCSettingsIntent = "android.settings.NFC_SETTINGS";

      try {
        // Try to open NFC settings directly using Linking API
        await Linking.sendIntent(NFCSettingsIntent);
        return true;
      } catch (error) {
        console.log(
          "Could not open NFC settings directly, trying alternatives",
          error
        );

        // Fallback to general settings
        await Linking.openSettings();
        Alert.alert(
          "Enable NFC",
          "Please enable NFC in your device settings to use this feature.",
          [{ text: "OK", style: "default" }]
        );
        return true;
      }
    } else if (Platform.OS === "ios") {
      // On iOS, we can only guide users to settings
      // iOS doesn't allow direct opening of specific settings pages via code
      Alert.alert(
        "Enable NFC",
        "Please go to Settings > Control Center and add NFC Tag Reader.",
        [
          { text: "Cancel", style: "cancel" },
          {
            text: "Open Settings",
            onPress: () => Linking.openSettings(),
          },
        ]
      );
      return true;
    }
    return false;
  } catch (error) {
    console.error("Error opening NFC settings:", error);

    // Last resort, just open general settings
    try {
      await Linking.openSettings();
      return true;
    } catch {
      return false;
    }
  }
};

// Check if NFC is supported and enabled
const checkNfcStatus = async (): Promise<NfcStatus> => {
  try {
    let isSupported = false;
    let isEnabled = false;

    try {
      // Check if NFC Manager is available
      if (typeof NfcManager === "undefined" || NfcManager === null) {
        console.warn("NFC Manager not available for status check");
        return {
          isSupported: false,
          isEnabled: false,
          isReading: false,
        };
      }

      // Try to initialize NFC if not already initialized
      if (!isNfcInitialized) {
        await initNfc();
      }

      // Check if NFC is supported - with error handling for bridgeless mode
      try {
        isSupported = await NfcManager.isSupported();
      } catch (supportError) {
        console.error("Error checking NFC support status:", supportError);
        isSupported = false;
      }

      // Only check if enabled when supported
      if (isSupported) {
        try {
          // isEnabled is only available on Android
          if (Platform.OS === "android") {
            isEnabled = await NfcManager.isEnabled();
          } else {
            // On iOS, if NFC is supported, consider it enabled
            isEnabled = true;
          }
        } catch (enabledError) {
          console.error("Error checking if NFC is enabled:", enabledError);
          isEnabled = false;
        }
      }
    } catch (err) {
      console.log("Error checking NFC support/enabled state:", err);
    }

    return {
      isSupported,
      isEnabled,
      isReading: false,
    };
  } catch (error) {
    console.error("Error checking NFC status:", error);
    return {
      isSupported: false,
      isEnabled: false,
      isReading: false,
    };
  }
};

// Start continuous listening for NFC tags
const startTagListener = async (): Promise<boolean> => {
  try {
    console.log("Starting continuous NFC tag listener");

    // Clean up any previous NFC resources first
    await cleanUpInternal();

    // Ensure NFC is initialized
    if (!isNfcInitialized) {
      console.log(
        "NFC not initialized, attempting to initialize before starting listener"
      );
      const initialized = await initNfc();
      if (!initialized) {
        console.error("Failed to initialize NFC before starting listener");
        return false;
      }
    }

    if (typeof NfcManager === "undefined" || NfcManager === null) {
      console.error("NFC Manager not available for tag listening");
      return false;
    }

    // Set up tag discovery listener
    NfcManager.setEventListener(NfcEvents.DiscoverTag, (tag: TagEvent) => {
      try {
        console.log("NFC tag detected in continuous listener", tag);
        if (tag && tag.id) {
          const tagId = tag.id.toString();

          // Store the tag info
          const tagInfo: NfcTagInfo = {
            id: tagId,
            timestamp: Date.now(),
            rawTag: tag,
          };

          detectedNfcTags.push(tagInfo);

          // You could implement additional processing here in the future
        }
      } catch (error) {
        console.error("Error processing continuous tag data:", error);
      }
    });

    console.log("Registering for continuous tag discovery");
    await NfcManager.registerTagEvent();
    isListeningForTags = true;
    return true;
  } catch (error) {
    console.error("Error starting continuous NFC tag listener:", error);
    await cleanUpInternal();
    isListeningForTags = false;
    return false;
  }
};

// Stop the continuous tag listener
const stopTagListener = async (): Promise<void> => {
  console.log("Stopping continuous NFC tag listener");
  isListeningForTags = false;
  await cleanUpInternal();
};

// Check if we're currently listening for tags
const isListening = (): boolean => {
  return isListeningForTags;
};

// Admin: Read NFC tag ID (single read)
const readNfcTag = async (): Promise<string | null> => {
  try {
    // console.log("readNfcTag: Starting NFC read operation");

    // Clean up any previous NFC resources first
    await cleanUpInternal();

    // Ensure NFC is initialized
    if (!isNfcInitialized) {
      //   console.log("readNfcTag: NFC not initialized, attempting to initialize");
      const initialized = await initNfc();
      if (!initialized) {
        console.error("readNfcTag: Failed to initialize NFC before reading");
        return null;
      }
    }

    if (typeof NfcManager === "undefined" || NfcManager === null) {
      console.error("readNfcTag: NFC Manager not available for reading");
      return null;
    }

    // Try different NFC technologies in sequence
    const technologies = [NfcTech.NfcA, NfcTech.NfcB, NfcTech.IsoDep];
    let tag = null;

    for (const tech of technologies) {
      try {
        await NfcManager.requestTechnology(tech);
        tag = await NfcManager.getTag();
        if (tag && tag.id) {
          break;
        }
      } catch (techError) {
        await cleanUpInternal();
        continue;
      }
    }

    if (!tag || !tag.id) {
      // console.log('readNfcTag: No valid tag found with any technology');
      return null;
    }

    // Store this tag in our history
    const tagId = tag.id.toString();
    detectedNfcTags.push({
      id: tagId,
      timestamp: Date.now(),
      rawTag: tag,
    });

    console.log("readNfcTag: Tag ID discovered:", tagId);

    if (Platform.OS === "ios") {
      NfcManager.setAlertMessageIOS("NFC Tag Read Successfully!");
    }

    // Clean up after successful read
    await cleanUpInternal();
    return tagId;
  } catch (error) {
    console.error("readNfcTag: Error in NFC read operation:", error);
    await cleanUpInternal();
    return null;
  }
};

// Internal function for proper cleanup (will always execute fully)
const cleanUpInternal = async (): Promise<void> => {
  // console.log('Cleaning up NFC resources');

  try {
    // Remove event listeners
    NfcManager.setEventListener(NfcEvents.DiscoverTag, null);

    // Unregister tag events
    try {
      await NfcManager.unregisterTagEvent();
    } catch (e) {
      // Ignore errors during unregister, might not be registered
    }

    // Cancel any technology requests
    try {
      await NfcManager.cancelTechnologyRequest();
    } catch (e) {
      // Ignore errors, no tech might be requested
    }
  } catch (error) {
    console.error("Error during NFC cleanup:", error);
  }
};

// Clean up resources (external-facing function)
const cleanUp = async (): Promise<void> => {
  if (typeof NfcManager !== "undefined" && NfcManager !== null) {
    await cleanUpInternal();
  }
};

export default {
  initNfc,
  checkNfcStatus,
  readNfcTag,
  cleanUp,
  openNfcSettings,
  startTagListener,
  stopTagListener,
  isListening,
  getDetectedTags,
  clearDetectedTags,
};
