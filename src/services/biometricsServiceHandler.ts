import { useCallback, useEffect, useState } from "react";
import { getStoreValue, setStoreValue } from "../utils/storage";
import {
  authenticateWithBiometrics,
  enableBiometrics,
  getBiometricStatus,
  setBiometricEnabled,
} from "./biometrics";
import { setPin } from "./pin";

export function useBiometricModalHandler(userRole: any, pathname: string) {
  const [showBiometricModal, setShowBiometricModal] = useState(false);
  const [showPinModal, setShowPinModal] = useState(false);

  const shouldShowForScreen =
    (userRole?.admin && pathname.includes("appointments")) ||
    (userRole?.customer && pathname.includes("calendar")) ||
    (userRole?.staff && pathname.includes("staffAssignRejectAppointments"));

  useEffect(() => {
    if (!shouldShowForScreen) {
      setShowBiometricModal(false);
      setShowPinModal(false);
      return;
    }
    (async () => {
      const promptStatus = getStoreValue({ key: "biometricPromptStatus" });
      if (promptStatus === "never" || promptStatus === "enable") {
        setShowBiometricModal(false);
        return;
      }
      const status = await getBiometricStatus();
      if (status.hardwareAvailable && status.enrolled && !status.enabled) {
        setShowBiometricModal(true);
      }
    })();
  }, [userRole, pathname, shouldShowForScreen]);

  const handleBioNever = useCallback(() => {
    setShowBiometricModal(false);
    setBiometricEnabled(false);
    setStoreValue({ key: "biometricPromptStatus", value: "never" });
  }, []);

  const handleBioLater = useCallback(() => {
    setShowBiometricModal(false);
  }, []);

  const handleBioEnable = useCallback(() => {
    setShowBiometricModal(false);
    setShowPinModal(true);
    setStoreValue({ key: "biometricPromptStatus", value: "enable" });
  }, []);

  const handlePinComplete = useCallback(async (pin: string) => {
    try {
      await setPin(pin);
      const status = await getBiometricStatus();
      if (!status.enabled) {
        const email = (getStoreValue({ key: "email" }) as any) || "";
        const password = (getStoreValue({ key: "password" }) as any) || "";
        await enableBiometrics({ email, password });
      }
    } finally {
      setShowPinModal(false);
    }
    try {
      await authenticateWithBiometrics("Authenticate to secure access");
    } catch {}
  }, []);

  return {
    shouldShowForScreen,
    showBiometricModal,
    showPinModal,
    setShowBiometricModal,
    setShowPinModal,
    handleBioNever,
    handleBioLater,
    handleBioEnable,
    handlePinComplete,
  };
}
