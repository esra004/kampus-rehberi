import React from "react";
import { Stack } from "expo-router";
import { AppProvider } from "../context/AppContext";

export default function RootLayout() {
  return (
    <AppProvider>
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: "#0b3d91" },
          headerTintColor: "#fff",
          headerTitleStyle: { fontWeight: "700" },
        }}
      >
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="yemekhane" options={{ title: "Yemekhane Menüsü" }} />
        <Stack.Screen name="duyurular" options={{ title: "Duyurular & Etkinlikler" }} />
      </Stack>
    </AppProvider>
  );
}