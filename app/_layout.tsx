import { api } from "@/src/services/api";
import { authStorage } from "@/src/services/authStorage";
import {
  router,
  Stack,
  useRootNavigationState,
  useSegments
} from "expo-router";
import { useEffect, useState } from "react";
import { ActivityIndicator, StyleSheet, View } from "react-native";

export default function RootLayout() {
  const segments = useSegments();
  const navigationState = useRootNavigationState();
  const [isReady, setIsReady] = useState(false);

  // Wait for navigation to be ready
  if (!navigationState?.key) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator size="large" color="#13ec5b" />
      </View>
    );
  }

  useEffect(() => {
    async function initializeApp() {
      try {
        const token = await authStorage.getToken();
        console.log("🔐 Token exists:", !!token);

        const inAuth = segments[0] === "(auth)";
        const inOnboarding = segments[0] === "(onboarding)";
        const inTabs = segments[0] === "(tabs)";

        // NO TOKEN → MUST BE IN AUTH
        if (!token) {
          console.log("❌ No token");
          if (!inAuth) {
            console.log("→ Redirecting to welcome");
            router.replace("/(auth)/welcome");
          } else {
            console.log("→ Already in auth, no redirect needed");
          }
          setIsReady(true);
          return;
        }

        // HAS TOKEN → CHECK ONBOARDING
        console.log("✅ Token found - checking onboarding");
        const onboardingStatus = await api.getOnboardingStatus();

        if (onboardingStatus.error || !onboardingStatus.data) {
          console.log("⚠️ Failed to get status - clearing token");
          await authStorage.clearToken();
          router.replace("/(auth)/welcome");
          setIsReady(true);
          return;
        }

        // PROFILE INCOMPLETE
        if (!onboardingStatus.data?.completed) {
          console.log("📝 Profile incomplete");
          
          type OnboardingStep = 
            | "basic-profile" 
            | "goals" 
            | "setup" 
            | "safety";
          
          const step = (onboardingStatus.data.current_step || 
            "basic-profile") as OnboardingStep;

          if (!inOnboarding) {
            console.log(`→ Redirecting to onboarding/${step}`);
            router.replace(`/(onboarding)/${step}`);
          } else {
            console.log("→ Already in onboarding");
          }
          setIsReady(true);
          return;
        }

        // PROFILE COMPLETE
        console.log("🎉 Profile complete");
        if (!inTabs) {
          console.log("→ Redirecting to tabs");
          router.replace("/(tabs)");
        } else {
          console.log("→ Already in tabs");
        }
        setIsReady(true);

      } catch (error) {
        console.error("💥 Boot error:", error);
        router.replace("/(auth)/welcome");
        setIsReady(true);
      }
    }

    // CRITICAL: Only run once when navigation is ready
    if (!isReady) {
      initializeApp();
    }
  }, [isReady]); // Changed from [segments] to [isReady]

  if (!isReady) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator size="large" color="#13ec5b" />
      </View>
    );
  }

  return <Stack screenOptions={{ headerShown: false }} />;
}

const styles = StyleSheet.create({
  loader: {
    flex: 1,
    backgroundColor: "#102216",
    justifyContent: "center",
    alignItems: "center",
  },
});