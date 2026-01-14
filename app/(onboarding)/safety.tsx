import { LoadingButton } from "@/src/components/LoadingButton";
import { api } from "@/src/services/api";
import { MaterialIcons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useState } from "react";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

const INJURY_OPTIONS = [
  { id: "knee_pain", label: "Knee Pain", icon: "healing" },
  { id: "lower_back_pain", label: "Lower Back Pain", icon: "sentiment-very-dissatisfied" },
  { id: "shoulder_pain", label: "Shoulder Pain", icon: "pan-tool" },
  { id: "elbow_pain", label: "Elbow Pain", icon: "back-hand" },
  { id: "wrist_pain", label: "Wrist Pain", icon: "waving-hand" },
  { id: "ankle_pain", label: "Ankle Pain", icon: "directions-walk" },
  { id: "hip_pain", label: "Hip Pain", icon: "accessibility-new" },
  { id: "neck_pain", label: "Neck Pain", icon: "face" },
];

export default function SafetyScreen() {
  const [injuries, setInjuries] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const toggleInjury = (injuryId: string) => {
    if (injuries.includes(injuryId)) {
      setInjuries(injuries.filter((id) => id !== injuryId));
    } else {
      setInjuries([...injuries, injuryId]);
    }
    setError(null);
  };

  const handleSubmit = async () => {
    try {
      setLoading(true);
      setError(null);

      const res = await api.updateSafety({
        injuries: injuries,
      });

      if (res.error) {
        setError(res.error);
        return;
      }

      // Profile complete! Navigate to main app
      router.replace("/(tabs)/create-workout");
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        {/* Header */}
        <View style={styles.header}>
          <Pressable onPress={() => router.back()}>
            <MaterialIcons name="arrow-back-ios" size={22} color="#fff" />
          </Pressable>
        </View>

        <Text style={styles.step}>Step 4 of 4</Text>
        <Text style={styles.title}>Safety First</Text>
        <Text style={styles.subtitle}>
          Select any current injuries or limitations. We'll adjust your workouts accordingly.
        </Text>

        {/* Info Banner */}
        <View style={styles.infoBanner}>
          <MaterialIcons name="info" size={20} color="#39E079" />
          <Text style={styles.infoText}>
            You can skip this step if you have no injuries
          </Text>
        </View>

        {/* Injury Selection */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            Current Injuries or Pain ({injuries.length} selected)
          </Text>
          <View style={styles.grid}>
            {INJURY_OPTIONS.map((injury) => {
              const isSelected = injuries.includes(injury.id);
              return (
                <Pressable
                  key={injury.id}
                  style={[
                    styles.injuryCard,
                    isSelected && styles.injuryCardActive,
                  ]}
                  onPress={() => toggleInjury(injury.id)}
                >
                  <MaterialIcons
                    name={injury.icon as any}
                    size={28}
                    color={isSelected ? "#122017" : "#39E079"}
                  />
                  <Text
                    style={[
                      styles.injuryText,
                      isSelected && styles.injuryTextActive,
                    ]}
                  >
                    {injury.label}
                  </Text>
                  {isSelected && (
                    <View style={styles.checkBadge}>
                      <MaterialIcons name="check" size={16} color="#122017" />
                    </View>
                  )}
                </Pressable>
              );
            })}
          </View>
        </View>

        {/* No Injuries Option */}
        <Pressable
          style={styles.noInjuryButton}
          onPress={() => {
            setInjuries([]);
            setError(null);
          }}
        >
          <MaterialIcons name="check-circle-outline" size={24} color="#39E079" />
          <Text style={styles.noInjuryText}>
            I have no current injuries or limitations
          </Text>
        </Pressable>

        {error && <Text style={styles.errorText}>{error}</Text>}

        <LoadingButton
          title="Complete Setup"
          loading={loading}
          onPress={handleSubmit}
        />

        <Text style={styles.disclaimer}>
          By completing setup, you acknowledge that this app is for informational purposes.
          Consult a healthcare professional before starting any fitness program.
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
  content: {
    padding: 24,
    paddingTop: 60,
    paddingBottom: 40,
  },
  header: {
    marginBottom: 24,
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
    marginBottom: 24,
    lineHeight: 22,
  },
  infoBanner: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    padding: 16,
    borderRadius: 12,
    backgroundColor: "rgba(57, 224, 121, 0.1)",
    borderWidth: 1,
    borderColor: "rgba(57, 224, 121, 0.3)",
    marginBottom: 32,
  },
  infoText: {
    flex: 1,
    fontSize: 14,
    color: "#39E079",
    fontWeight: "500",
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#ffffff",
    marginBottom: 16,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
  },
  injuryCard: {
    width: "48%",
    aspectRatio: 1.2,
    padding: 16,
    borderRadius: 12,
    backgroundColor: "#193322",
    borderWidth: 2,
    borderColor: "#326744",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    position: "relative",
  },
  injuryCardActive: {
    backgroundColor: "#39E079",
    borderColor: "#39E079",
  },
  injuryText: {
    fontSize: 14,
    fontWeight: "700",
    color: "#ffffff",
    textAlign: "center",
  },
  injuryTextActive: {
    color: "#122017",
  },
  checkBadge: {
    position: "absolute",
    top: 8,
    right: 8,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: "#122017",
    alignItems: "center",
    justifyContent: "center",
  },
  noInjuryButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
    padding: 16,
    borderRadius: 12,
    backgroundColor: "#193322",
    borderWidth: 2,
    borderColor: "#39E079",
    marginBottom: 24,
  },
  noInjuryText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#39E079",
  },
  errorText: {
    marginBottom: 16,
    color: "#ef4444",
    fontSize: 14,
    fontWeight: "500",
    textAlign: "center",
  },
  disclaimer: {
    marginTop: 24,
    fontSize: 12,
    color: "#6b7280",
    textAlign: "center",
    lineHeight: 18,
  },
});