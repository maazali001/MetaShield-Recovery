"use client";

import { useEffect } from "react";
import { Capacitor } from "@capacitor/core";

export function MobileClassProvider() {
  useEffect(() => {
    const root = document.documentElement;
    const isNative =
      Capacitor.isNativePlatform() ||
      window.location.protocol === "capacitor:" ||
      (window.location.protocol === "http:" &&
        window.location.hostname === "localhost" &&
        "Capacitor" in window);

    if (isNative) {
      root.classList.add("capacitor-native");
    } else {
      root.classList.remove("capacitor-native");
    }
  }, []);

  return null;
}
