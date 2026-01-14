import { LoadingButton } from "@/src/components/LoadingButton";
import { api } from "@/src/services/api";
import { authStorage } from "@/src/services/authStorage";
import { MaterialCommunityIcons, MaterialIcons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useState } from "react";
import {
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    View,
} from "react-native";

export default function RegisterScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

    const handleRegister = async () => {
    if (!email || !password || !confirmPassword) {
        setError("Please fill in all fields");
        return;
    }

    if (password !== confirmPassword) {
        setError("Passwords do not match");
        return;
    }

    try {
        setLoading(true);

        const res = await api.register(email, password, confirmPassword);

        if (res.error || !res.data) {
        setError(res.error ?? "Registration failed");
        return;
        }

        await authStorage.saveToken(res.data.token);
        router.replace("/(onboarding)/basic-profile");
    } finally {
        setLoading(false);
    }
    };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable onPress={() => router.back()}>
          <MaterialIcons name="arrow-back-ios" size={22} color="#fff" />
        </Pressable>
        <Text style={styles.headerTitle}>Sign Up</Text>
        <View style={{ width: 22 }} />
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {/* Headline */}
        <Text style={styles.title}>Create Account</Text>
        <Text style={styles.subtitle}>
          Start your AI-powered fitness journey with TrainCraft.
        </Text>

        {/* Email */}
        <View style={styles.field}>
          <Text style={styles.label}>Email</Text>
          <TextInput
            placeholder="Enter your email"
            placeholderTextColor="#92c9a4"
            value={email}
            onChangeText={(text) => {
              setEmail(text);
              setError(null);
            }}
            keyboardType="email-address"
            autoCapitalize="none"
            style={[
              styles.input,
              error && styles.inputError,
            ]}
          />
          {error && <Text style={styles.errorText}>{error}</Text>}
        </View>

        {/* Password */}
        <View style={styles.field}>
          <Text style={styles.label}>Password</Text>
          <View style={styles.passwordRow}>
            <TextInput
              placeholder="Create a password"
              placeholderTextColor="#92c9a4"
              value={password}
              onChangeText={(text) => {
                setPassword(text);
                setError(null);
              }}
              secureTextEntry={!showPassword}
              style={[styles.input, styles.passwordInput]}
            />
            <Pressable
              style={styles.eye}
              onPress={() => setShowPassword(!showPassword)}
            >
              <MaterialIcons
                name={showPassword ? "visibility-off" : "visibility"}
                size={22}
                color="#92c9a4"
              />
            </Pressable>
          </View>
        </View>

        {/* Confirm Password */}
        <View style={styles.field}>
          <Text style={styles.label}>Confirm Password</Text>
          <View style={styles.passwordRow}>
            <TextInput
              placeholder="Repeat your password"
              placeholderTextColor="#92c9a4"
              value={confirmPassword}
              onChangeText={(text) => {
                setConfirmPassword(text);
                setError(null);
              }}
              secureTextEntry={!showPassword}
              style={[styles.input, styles.passwordInput]}
            />
            <Pressable
              style={styles.eye}
              onPress={() => setShowPassword(!showPassword)}
            >
              <MaterialIcons
                name={showPassword ? "visibility-off" : "visibility"}
                size={22}
                color="#92c9a4"
              />
            </Pressable>
          </View>
        </View>

        {/* Create Account Button */}
        <LoadingButton
          title="Create Account"
          loading={loading}
          onPress={handleRegister}
        />

        {/* Divider */}
        <View style={styles.dividerRow}>
          <View style={styles.divider} />
          <Text style={styles.or}>OR</Text>
          <View style={styles.divider} />
        </View>

        {/* Google (UI only for now) */}
        <Pressable style={styles.googleButton}>
          <MaterialCommunityIcons name="google" size={22} color="#000" />
          <Text style={styles.googleText}>Continue with Google</Text>
        </Pressable>

        {/* Footer */}
        <Text style={styles.footerText}>
          Already have an account?
          <Text
            style={styles.link}
            onPress={() => router.push("/(auth)/login")}
          >
            {" "}
            Log In
          </Text>
        </Text>

        {/* Disclaimer */}
        <Text style={styles.disclaimer}>
          By signing up, you agree to TrainCraft’s{" "}
          <Text style={styles.underline}>Terms of Service</Text> and{" "}
          <Text style={styles.underline}>Privacy Policy</Text>.
        </Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#102216",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingTop: 60,
    paddingBottom: 12,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#ffffff",
  },
  content: {
    paddingHorizontal: 16,
    paddingBottom: 40,
  },
  title: {
    fontSize: 32,
    fontWeight: "800",
    color: "#ffffff",
    marginTop: 16,
  },
  subtitle: {
    fontSize: 15,
    color: "#9ca3af",
    marginTop: 8,
    marginBottom: 24,
  },
  field: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: "600",
    color: "#ffffff",
    marginBottom: 8,
  },
  input: {
    height: 56,
    borderRadius: 12,
    paddingHorizontal: 16,
    backgroundColor: "#193322",
    color: "#ffffff",
    borderWidth: 1,
    borderColor: "#326744",
  },
  inputError: {
    borderColor: "#ef4444",
  },
  errorText: {
    marginTop: 6,
    color: "#ef4444",
    fontSize: 14,
    fontWeight: "500",
  },
  passwordRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  passwordInput: {
    flex: 1,
    borderTopRightRadius: 0,
    borderBottomRightRadius: 0,
  },
  eye: {
    height: 56,
    width: 56,
    backgroundColor: "#193322",
    borderWidth: 1,
    borderColor: "#326744",
    borderLeftWidth: 0,
    borderTopRightRadius: 12,
    borderBottomRightRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  dividerRow: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 24,
  },
  divider: {
    flex: 1,
    height: 1,
    backgroundColor: "#374151",
  },
  or: {
    marginHorizontal: 12,
    color: "#9ca3af",
    fontWeight: "600",
  },
  googleButton: {
    height: 56,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#326744",
    backgroundColor: "#ffffff",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
  },
  googleText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#000000",
  },
  footerText: {
    textAlign: "center",
    marginTop: 24,
    color: "#9ca3af",
  },
  link: {
    color: "#13ec5b",
    fontWeight: "700",
  },
  disclaimer: {
    marginTop: 32,
    fontSize: 12,
    color: "#6b7280",
    textAlign: "center",
    lineHeight: 18,
  },
  underline: {
    textDecorationLine: "underline",
  },
});
