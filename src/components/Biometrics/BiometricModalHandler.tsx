import { useUser } from "@/src/context";
import { useBiometricModalHandler } from "@/src/services/biometricsServiceHandler";
import { usePathname } from "expo-router";
import React from "react";
import { BiometricEnableModal } from "./BiometricEnableModal";
import { PinSetupModal } from "./PinSetupModal";

export const BiometricModalHandler: React.FC = () => {
  const { userRole } = useUser();
  const pathname = usePathname();
  const {
    shouldShowForScreen,
    showBiometricModal,
    showPinModal,
    setShowPinModal,
    handleBioNever,
    handleBioLater,
    handleBioEnable,
    handlePinComplete,
  } = useBiometricModalHandler(userRole, pathname);

  if (!shouldShowForScreen) return null;

  return (
    <>
      <BiometricEnableModal
        visible={!!showBiometricModal}
        onNever={handleBioNever}
        onLater={handleBioLater}
        onEnable={handleBioEnable}
      />
      <PinSetupModal
        visible={!!showPinModal}
        onCancel={() => setShowPinModal(false)}
        onComplete={handlePinComplete}
      />
    </>
  );
};
