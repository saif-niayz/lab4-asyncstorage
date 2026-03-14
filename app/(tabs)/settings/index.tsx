import {
  StyleSheet,
  Text,
  View,
  Switch,
  Pressable,
  ActivityIndicator,
} from "react-native";
import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import AppCard from "@/components/app-card";
import { theme } from "@/styles/theme";
import React, { useState, useEffect } from "react";
import * as storage from "@/lib/storage";

const Settings = () => {
  const [notifications, setNontification] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Load settings from storage on component mount
  useEffect(() => {
    const loadSettings = async () => {
      const savedNotifications = await storage.get<boolean>(
        storage.STORAGE_KEYS.NOTIFICATIONS,
      );

      const savedTheme = await storage.get<boolean>(
        storage.STORAGE_KEYS.THEME,
      );

      if (savedNotifications !== null) {
        setNontification(savedNotifications);
      }

      if (savedTheme !== null) {
        setDarkMode(savedTheme);
      }

      setIsLoading(false);
    };

    loadSettings();
  }, []);

  // Save notification preference when toggled
  const handleToggle = async (value: boolean) => {
    setNontification(value);
    await storage.set(storage.STORAGE_KEYS.NOTIFICATIONS, value);
  };

  // Save dark mode preference when toggled
  const handleDarkModeToggle = async (value: boolean) => {
    setDarkMode(value);
    await storage.set(storage.STORAGE_KEYS.THEME, value);
  };

  if (isLoading) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color={theme.colors.primary} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.h1}>Setting</Text>

      <AppCard
        title="Notifications"
        subtitle="Enable app notifications"
        right={<Switch value={notifications} onValueChange={handleToggle} />}
      />

      <AppCard
        title="Dark Mode"
        subtitle="Use dark theme"
        right={<Switch value={darkMode} onValueChange={handleDarkModeToggle} />}
      />

      <Text style={styles.storageText}>Stored: {darkMode ? "true" : "false"}</Text>

      <Pressable onPress={() => router.push("/(tabs)/settings/profile")}>
        <AppCard
          title="Account"
          subtitle="Update Profile settings"
          right={
            <Ionicons
              name="chevron-forward"
              size={24}
              color={theme.colors.primary}
            />
          }
        />
      </Pressable>
    </View>
  );
};

export default Settings;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: theme.spacing.screen,
    backgroundColor: theme.colors.bg,
  },
  h1: {
    fontSize: 22,
    fontWeight: "800",
    marginBottom: 12,
    color: theme.colors.text,
  },
  storageText: {
    fontSize: 14,
    marginTop: 6,
    marginBottom: 12,
    color: theme.colors.text,
  },
});