import { useEffect, useState } from "react";
import { Stack } from "expo-router";
import { StatusBar } from "react-native";
import * as SplashScreen from "expo-splash-screen";

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    // Small delay so splash shows properly
    const timer = setTimeout(() => {
      SplashScreen.hideAsync();
      setReady(true);
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  if (!ready) return null;

  return (
    <>
      <StatusBar barStyle="light-content" />
      <Stack screenOptions={{ headerShown: false }}>
        {/* Login is the first screen */}
        <Stack.Screen
          name="login"
          options={{
            headerShown: false,
            gestureEnabled: false,  // can't swipe back to login
            animation: "fade",
          }}
        />
        {/* Tabs come after login */}
        <Stack.Screen
          name="(tabs)"
          options={{
            headerShown: false,
            gestureEnabled: false,  // can't swipe back to login
            animation: "slide_from_right",
          }}
        />
      </Stack>
    </>
  );
}