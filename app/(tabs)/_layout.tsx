import { Tabs } from "expo-router";
import React from "react";

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: "#020617",
          borderTopColor: "#111",
        },
        tabBarActiveTintColor: "#00f5ff",
        tabBarInactiveTintColor: "#555",
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
        }}
      />

      {/* ❌ REMOVE IF NOT USING */}
      {/* 
      <Tabs.Screen
        name="explore"
        options={{
          title: "Explore",
        }}
      />
      */}
    </Tabs>
  );
}