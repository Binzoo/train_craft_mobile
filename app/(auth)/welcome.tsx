import { MaterialIcons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import {
    ImageBackground,
    Pressable,
    StyleSheet,
    Text,
    View
} from "react-native";

export default function WelcomeScreen() {
  return (
    <View style={styles.container}>
      {/* Background glow */}
      <LinearGradient
        colors={["rgba(57,224,121,0.15)", "transparent"]}
        style={styles.backgroundGlow}
      />

      {/* Header */}
      <View style={styles.header}>
        <View style={styles.logo}>
          <MaterialIcons name="fitness-center" size={32} color="#122017" />
        </View>
        <Text style={styles.appName}>TrainCraft</Text>
      </View>

      {/* Hero Image */}
      <View style={styles.heroWrapper}>
        <ImageBackground
          source={{
            uri: "https://lh3.googleusercontent.com/aida-public/AB6AXuC6M3DeKX-jfw6GkJ8MqkC_uvuEehjKKUlTLm7ycU6RrO8c114e4YOO4f89xsufrZeqMxsdNbplpE2tCs1UfshK9dt16MwmFjDY45hfrCAUA6vcUSKlJjhqsse2DcVRrptiyjxIG3ucLXMu7psbGNPx_l3lVvk0gi04X5sMqqXntk-2cZZPaMfJu0M2suvgCnuhXTIf14ttbQ9ARS4infzOhRWRohn4G3N4zfBvuozByFzGqqdKT0HKwzkO8VdDkwV7iwunkuMd65o",
          }}
          style={styles.hero}
          imageStyle={styles.heroImage}
        >
          <View style={styles.aiBadge}>
            <MaterialIcons name="bolt" size={14} color="#39E079" />
            <Text style={styles.aiBadgeText}>AI PERFORMANCE</Text>
          </View>
        </ImageBackground>
      </View>

      {/* Text */}
      <View style={styles.textBlock}>
        <Text style={styles.title}>
          AI-crafted workouts,{" "}
          <Text style={styles.highlight}>built for you</Text>
        </Text>
        <Text style={styles.subtitle}>
          Personalized training plans that adapt to your progress in real-time.
        </Text>
      </View>

      {/* Actions */}
      <View style={styles.footer}>
        <Pressable
          style={styles.primaryButton}
          onPress={() => router.push("/(auth)/register")}
        >
          <Text style={styles.primaryButtonText}>Get Started</Text>
          <MaterialIcons name="arrow-forward" size={22} color="#122017" />
        </Pressable>

        <Pressable onPress={() => router.push("/(auth)/login")}>
          <Text style={styles.loginText}>
            Already have an account?
            <Text style={styles.loginLink}> Log in</Text>
          </Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#122017",
    paddingHorizontal: 24,
  },
  backgroundGlow: {
    position: "absolute",
    top: -100,
    left: -100,
    width: 300,
    height: 300,
    borderRadius: 150,
  },
  header: {
    alignItems: "center",
    paddingTop: 64,
    paddingBottom: 24,
  },
  logo: {
    width: 56,
    height: 56,
    borderRadius: 12,
    backgroundColor: "#39E079",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 8,
  },
  appName: {
    fontSize: 22,
    fontWeight: "700",
    color: "#ffffff",
  },
  heroWrapper: {
    alignItems: "center",
    marginBottom: 32,
  },
  hero: {
    width: "100%",
    aspectRatio: 1,
    borderRadius: 20,
    overflow: "hidden",
    justifyContent: "flex-end",
    padding: 16,
  },
  heroImage: {
    borderRadius: 20,
  },
  aiBadge: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    gap: 6,
    backgroundColor: "rgba(57,224,121,0.15)",
    borderColor: "rgba(57,224,121,0.3)",
    borderWidth: 1,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  aiBadgeText: {
    color: "#39E079",
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 1,
  },
  textBlock: {
    alignItems: "center",
    marginBottom: 32,
  },
  title: {
    fontSize: 30,
    fontWeight: "800",
    color: "#ffffff",
    textAlign: "center",
    marginBottom: 12,
  },
  highlight: {
    color: "#39E079",
  },
  subtitle: {
    fontSize: 15,
    color: "#9ca3af",
    textAlign: "center",
    lineHeight: 22,
  },
  footer: {
    marginTop: "auto",
    paddingBottom: 32,
  },
  primaryButton: {
    flexDirection: "row",
    gap: 8,
    backgroundColor: "#39E079",
    height: 56,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
  },
  primaryButtonText: {
    fontSize: 18,
    fontWeight: "700",
    color: "#122017",
  },
  loginText: {
    textAlign: "center",
    fontSize: 14,
    color: "#9ca3af",
  },
  loginLink: {
    color: "#39E079",
    fontWeight: "600",
  },
});
