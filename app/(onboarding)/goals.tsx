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

const GOALS = [
  { id: "fat_loss", label: "Fat Loss", icon: "local-fire-department" },
  { id: "muscle", label: "Muscle Gain", icon: "fitness-center" },
  { id: "strength", label: "Strength", icon: "sports-martial-arts" },
  { id: "fitness", label: "General Fitness", icon: "directions-run" },
];

const EXPERIENCE_LEVELS = [
  { id: "beginner", label: "Beginner", desc: "New to working out" },
  { id: "intermediate", label: "Intermediate", desc: "6+ months training" },
  { id: "advanced", label: "Advanced", desc: "2+ years training" },
];

export default function GoalsScreen() {
  const [goal, setGoal] = useState<string | null>(null);
  const [experienceLevel, setExperienceLevel] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async () => {
    if (goal === null || experienceLevel === null) {
      setError("Please select both goal and experience level");
      return;
    }

    try {
      setLoading(true);
      setError(null);

      const res = await api.updateGoals({
        goal,
        experience_level: experienceLevel,
      });

      if (res.error) {
        setError(res.error);
        return;
      }

      router.replace("/(onboarding)/setup");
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

        <Text style={styles.step}>Step 2 of 4</Text>
        <Text style={styles.title}>Your Goals</Text>
        <Text style={styles.subtitle}>
          What do you want to achieve?
        </Text>

        {/* Goal Selection */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Primary Goal</Text>
          <View style={styles.grid}>
            {GOALS.map((g) => (
              <Pressable
                key={g.id}
                style={[
                  styles.card,
                  goal === g.id && styles.cardActive,
                ]}
                onPress={() => {
                  setGoal(g.id);
                  setError(null);
                }}
              >
                <MaterialIcons
                  name={g.icon as any}
                  size={32}
                  color={goal === g.id ? "#122017" : "#39E079"}
                />
                <Text
                  style={[
                    styles.cardText,
                    goal === g.id && styles.cardTextActive,
                  ]}
                >
                  {g.label}
                </Text>
              </Pressable>
            ))}
          </View>
        </View>

        {/* Experience Level */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Experience Level</Text>
          {EXPERIENCE_LEVELS.map((level) => (
            <Pressable
              key={level.id}
              style={[
                styles.levelCard,
                experienceLevel === level.id && styles.levelCardActive,
              ]}
              onPress={() => {
                setExperienceLevel(level.id);
                setError(null);
              }}
            >
              <View style={styles.levelInfo}>
                <Text
                  style={[
                    styles.levelLabel,
                    experienceLevel === level.id && styles.levelLabelActive,
                  ]}
                >
                  {level.label}
                </Text>
                <Text
                  style={[
                    styles.levelDesc,
                    experienceLevel === level.id && styles.levelDescActive,
                  ]}
                >
                  {level.desc}
                </Text>
              </View>
              {experienceLevel === level.id && (
                <MaterialIcons name="check-circle" size={24} color="#122017" />
              )}
            </Pressable>
          ))}
        </View>

        {error && <Text style={styles.errorText}>{error}</Text>}

        <LoadingButton
          title="Continue"
          loading={loading}
          onPress={handleSubmit}
        />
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
    marginBottom: 32,
  },
  section: {
    marginBottom: 32,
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
  card: {
    width: "48%",
    aspectRatio: 1,
    borderRadius: 16,
    backgroundColor: "#193322",
    borderWidth: 2,
    borderColor: "#326744",
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
  },
  cardActive: {
    backgroundColor: "#39E079",
    borderColor: "#39E079",
  },
  cardText: {
    fontSize: 16,
    fontWeight: "700",
    color: "#ffffff",
  },
  cardTextActive: {
    color: "#122017",
  },
  levelCard: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 16,
    borderRadius: 12,
    backgroundColor: "#193322",
    borderWidth: 2,
    borderColor: "#326744",
    marginBottom: 12,
  },
  levelCardActive: {
    backgroundColor: "#39E079",
    borderColor: "#39E079",
  },
  levelInfo: {
    flex: 1,
  },
  levelLabel: {
    fontSize: 18,
    fontWeight: "700",
    color: "#ffffff",
    marginBottom: 4,
  },
  levelLabelActive: {
    color: "#122017",
  },
  levelDesc: {
    fontSize: 14,
    color: "#9ca3af",
  },
  levelDescActive: {
    color: "#122017",
    opacity: 0.7,
  },
  errorText: {
    marginBottom: 16,
    color: "#ef4444",
    fontSize: 14,
    fontWeight: "500",
    textAlign: "center",
  },
});