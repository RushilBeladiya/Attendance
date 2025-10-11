import messaging from "@react-native-firebase/messaging";
import { PermissionsAndroid, Platform } from "react-native";

/**
 * Request permission for notifications (iOS + Android 13+)
 */
export async function requestNotificationPermission(): Promise<boolean> {
  try {
    const authStatus = await messaging().requestPermission();
    let androidPermission = PermissionsAndroid.RESULTS.GRANTED;

    if (Platform.OS === "android" && Platform.Version >= 33) {
      androidPermission = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS
      );
    }

    const enabled =
      authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
      authStatus === messaging.AuthorizationStatus.PROVISIONAL;

    return enabled && androidPermission === PermissionsAndroid.RESULTS.GRANTED;
  } catch (error) {
    console.log("Error requesting notification permission:", error);
    return false;
  }
}

/**
 * Get FCM token for the device
 */
export async function getFcmToken(): Promise<string | null> {
  try {
    await messaging().registerDeviceForRemoteMessages();
    const token = await messaging().getToken();
    console.log("FCM Token:", token);
    return token;
  } catch (error) {
    console.log("Error getting FCM token:", error);
    return null;
  }
}

/**
 * Listen for foreground notifications
 */
export function setupForegroundNotificationListener() {
  return messaging().onMessage(async (remoteMessage) => {
    console.log("📩 Foreground Notification:", remoteMessage);

    alert(
      remoteMessage.notification?.title +
        "\n" +
        remoteMessage.notification?.body
    );
  });
}
