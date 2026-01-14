import { LoadingButton } from "@/src/components/LoadingButton";
import { api } from "@/src/services/api";
import { MaterialIcons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

export default function BasicProfileScreen() {
  const [firstName, setFirstName] = useState("");
  const [age, setAge] = useState("");
  const [sex, setSex] = useState<string | null>(null);
  const [heightCm, setHeightCm] = useState("");
  const [weightKg, setWeightKg] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async () => {
    // Validation
    if (!firstName || !age || sex === null || !heightCm || !weightKg) {
      setError("Please fill in all fields");
      return;
    }

    const ageNum = parseInt(age);
    const heightNum = parseInt(heightCm);
    const weightNum = parseFloat(weightKg);

    if (ageNum < 13 || ageNum > 120) {
      setError("Please enter a valid age");
      return;
    }

    if (heightNum < 100 || heightNum > 250) {
      setError("Please enter height in cm (100-250)");
      return;
    }

    if (weightNum < 30 || weightNum > 300) {
      setError("Please enter weight in kg (30-300)");
      return;
    }

    try {
      setLoading(true);
      setError(null);

      const res = await api.updateBasicProfile({
        first_name: firstName,
        age: ageNum,
        sex: sex,
        height_cm: heightNum,
        weight_kg: weightNum,
      });

      if (res.error) {
        setError(res.error);
        return;
      }

      // Success - go to next step
      router.replace("/(onboarding)/goals");
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <ScrollView contentContainerStyle={styles.content}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.step}>Step 1 of 4</Text>
          <Text style={styles.title}>Basic Profile</Text>
          <Text style={styles.subtitle}>
            Help us personalize your fitness journey
          </Text>
        </View>

        {/* Form */}
        <View style={styles.form}>
          {/* First Name */}
          <View style={styles.field}>
            <Text style={styles.label}>First Name</Text>
            <TextInput
              placeholder="Enter your first name"
              placeholderTextColor="#92c9a4"
              value={firstName}
              onChangeText={(text) => {
                setFirstName(text);
                setError(null);
              }}
              style={[styles.input, error && styles.inputError]}
            />
          </View>

          {/* Age */}
          <View style={styles.field}>
            <Text style={styles.label}>Age</Text>
            <TextInput
              placeholder="Enter your age"
              placeholderTextColor="#92c9a4"
              value={age}
              onChangeText={(text) => {
                setAge(text.replace(/[^0-9]/g, ""));
                setError(null);
              }}
              keyboardType="number-pad"
              maxLength={3}
              style={[styles.input, error && styles.inputError]}
            />
          </View>

          {/* Sex */}
          <View style={styles.field}>
            <Text style={styles.label}>Sex</Text>
            <View style={styles.buttonGroup}>
              <Pressable
                style={[
                  styles.optionButton,
                  sex === "male" && styles.optionButtonActive,
                ]}
                onPress={() => {
                  setSex("male");
                  setError(null);
                }}
              >
                <MaterialIcons
                  name="male"
                  size={20}
                  color={sex === "male" ? "#122017" : "#92c9a4"}
                />
                <Text
                  style={[
                    styles.optionText,
                    sex === "male" && styles.optionTextActive,
                  ]}
                >
                  Male
                </Text>
              </Pressable>

              <Pressable
                style={[
                  styles.optionButton,
                  sex === "female" && styles.optionButtonActive,
                ]}
                onPress={() => {
                  setSex("female");
                  setError(null);
                }}
              >
                <MaterialIcons
                  name="female"
                  size={20}
                  color={sex === "female" ? "#122017" : "#92c9a4"}
                />
                <Text
                  style={[
                    styles.optionText,
                    sex === "female" && styles.optionTextActive,
                  ]}
                >
                  Female
                </Text>
              </Pressable>
            </View>
          </View>

          {/* Height */}
          <View style={styles.field}>
            <Text style={styles.label}>Height (cm)</Text>
            <TextInput
              placeholder="e.g., 175"
              placeholderTextColor="#92c9a4"
              value={heightCm}
              onChangeText={(text) => {
                setHeightCm(text.replace(/[^0-9]/g, ""));
                setError(null);
              }}
              keyboardType="number-pad"
              maxLength={3}
              style={[styles.input, error && styles.inputError]}
            />
          </View>

          {/* Weight */}
          <View style={styles.field}>
            <Text style={styles.label}>Weight (kg)</Text>
            <TextInput
              placeholder="e.g., 70"
              placeholderTextColor="#92c9a4"
              value={weightKg}
              onChangeText={(text) => {
                // Allow decimal
                setWeightKg(text.replace(/[^0-9.]/g, ""));
                setError(null);
              }}
              keyboardType="decimal-pad"
              style={[styles.input, error && styles.inputError]}
            />
          </View>

          {/* Error */}
          {error && <Text style={styles.errorText}>{error}</Text>}
        </View>

        {/* Continue Button */}
        <LoadingButton
          title="Continue"
          loading={loading}
          onPress={handleSubmit}
        />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#102216",
  },
  content: {
    padding: 24,
    paddingTop: 60,
  },
  header: {
    marginBottom: 32,
  },
  step: {
    fontSize: 14,
    fontWeight: "600",
    color: "#39E079",
    marginBottom: 8,
  },
  title: {
    fontSize: 32,
    fontWeight: "800",
    color: "#ffffff",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 15,
    color: "#9ca3af",
    lineHeight: 22,
  },
  form: {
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
    fontSize: 16,
    borderWidth: 1,
    borderColor: "#326744",
  },
  inputError: {
    borderColor: "#ef4444",
  },
  buttonGroup: {
    flexDirection: "row",
    gap: 12,
  },
  optionButton: {
    flex: 1,
    height: 56,
    borderRadius: 12,
    backgroundColor: "#193322",
    borderWidth: 1,
    borderColor: "#326744",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  optionButtonActive: {
    backgroundColor: "#39E079",
    borderColor: "#39E079",
  },
  optionText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#92c9a4",
  },
  optionTextActive: {
    color: "#122017",
  },
  errorText: {
    marginTop: 6,
    color: "#ef4444",
    fontSize: 14,
    fontWeight: "500",
  },
});