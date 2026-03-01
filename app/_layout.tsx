import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import "react-native-reanimated";
import { SafeAreaProvider } from "react-native-safe-area-context";
import Toast from "react-native-toast-message";
import { SessionProvider } from "@/context/SessionContext";
import { useEffect } from "react";
import apiClient from "@/api/client";

export const unstable_settings = {
  anchor: "(tabs)",
};

export default function RootLayout() {
  useEffect(() => {
    const warmUpBackend = async () => {
      try {
        await apiClient.get("/health/");
        console.log("Backend awake");
      } catch (error) {
        console.log("Backend warming...");
      }
    };

    warmUpBackend();
  }, []);
  return (
    <SessionProvider>
      <SafeAreaProvider>
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="(tabs)" />
        </Stack>
        <StatusBar style="light" />
        <Toast />
      </SafeAreaProvider>
    </SessionProvider>
  );
}
