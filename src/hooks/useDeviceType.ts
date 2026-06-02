import { useEffect, useState } from "react";

export type DeviceType = "ios" | "android" | "desktop" | "unknown";

export function useDeviceType(): DeviceType {
  const [device, setDevice] = useState<DeviceType>("unknown");

  useEffect(() => {
    const ua = navigator.userAgent.toLowerCase();
    if (/iphone|ipad|ipod/.test(ua)) {
      setDevice("ios");
    } else if (/android/.test(ua)) {
      setDevice("android");
    } else {
      setDevice("desktop");
    }
  }, []);

  return device;
}
