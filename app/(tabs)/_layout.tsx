import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";
import React from "react";
import HeaderTop from "../../components/HeaderTop";

export default function TabsLayout() {
  return (
    <>
      <HeaderTop />
      <Tabs
        screenOptions={{
          headerShown: false,
          tabBarActiveTintColor: "#6bc0a9",
          tabBarInactiveTintColor: "#000",
          tabBarStyle: {
            backgroundColor: "#fff",
            borderTopWidth: 2,
            height: 60,
            paddingBottom: 8,
            paddingTop: 6,
          },
        }}
      >
        <Tabs.Screen
          name="home"
          options={{
            title: "Home",
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="home-outline" color={color} size={size} />
            ),
          }}
        />
        <Tabs.Screen
          name="pedidos"
          options={{
            title: "Pedidos",
            tabBarIcon: ({ color, size }) => (
              <Ionicons
                name="file-tray-full-outline"
                color={color}
                size={size}
              />
            ),
          }}
        />
        <Tabs.Screen
          name="perfil"
          options={{
            title: "Perfil",
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="person-outline" color={color} size={size} />
            ),
          }}
        />
      </Tabs>
    </>
  );
}
