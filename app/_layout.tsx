import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  Stack,
  router,
  useRootNavigationState,
  useSegments,
} from "expo-router";
import React, { useEffect, useState } from "react";
import { ActivityIndicator, StyleSheet, View } from "react-native";

const PUBLIC_ROUTE_GROUP = "(auth)";
const PRIVATE_ROUTE_GROUP = "(tabs)";

export default function RootLayout() {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);
  const segments = useSegments();
  const rootNavigationState = useRootNavigationState();

  const checkAuth = async () => {
    try {
      const token = await AsyncStorage.getItem("@Foodly:token");
      setIsAuthenticated(!!token);
    } catch (error) {
      setIsAuthenticated(false);
    }
  };

  useEffect(() => {
    checkAuth();
  }, [segments]);

  useEffect(() => {
    if (isAuthenticated === null || !rootNavigationState?.key) return;

    const inApp = segments[0] === PRIVATE_ROUTE_GROUP;

    if (!isAuthenticated && inApp) {
      router.replace("/(auth)");
    } else if (isAuthenticated && segments[0] === PUBLIC_ROUTE_GROUP) {
      router.replace("/(tabs)/home");
    }
  }, [isAuthenticated, segments, rootNavigationState?.key]);

  if (isAuthenticated === null || !rootNavigationState?.key) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#4CC9A6" />
      </View>
    );
  }

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name={PUBLIC_ROUTE_GROUP} />
      <Stack.Screen name={PRIVATE_ROUTE_GROUP} />
    </Stack>
  );
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f8fdfb",
  },
});
