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

const EQUIPMENT_OPTIONS = [
  { id: "gym", label: "Full Gym", icon: "fitness-center", desc: "Access to all equipment" },
  { id: "home_dumbbells", label: "Home (Dumbbells)", icon: "sports-handball", desc: "Dumbbells & basic gear" },
  { id: "home_none", label: "Home (Bodyweight)", icon: "accessibility", desc: "No equipment needed" },
];

const DAYS_PER_WEEK = [
  { id: 2, label: "2 Days" },
  { id: 3, label: "3 Days" },
  { id: 4, label: "4 Days" },
  { id: 5, label: "5 Days" },
  { id: 6, label: "6 Days" },
];

const PROGRAM_DURATION = [
  { id: 1, label: "1 Week", desc: "Quick start" },
  { id: 2, label: "2 Weeks", desc: "Most flexible" },
  { id: 4, label: "4 Weeks", desc: "Best results" },
];

export default function SetupScreen() {
  const [equipment, setEquipment] = useState<string | null>(null);
  const [daysPerWeek, setDaysPerWeek] = useState<number | null>(null);
  const [programDuration, setProgramDuration] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async () => {
    if (equipment === null || daysPerWeek === null || programDuration === null) {
      setError("Please complete all selections");
      return;
    }

    try {
      setLoading(true);
      setError(null);

      const res = await api.updateSetup({
        equipment,
        days_per_week: daysPerWeek,
        program_duration_weeks: programDuration,
      });

      if (res.error) {
        setError(res.error);
        return;
      }

      router.replace("/(onboarding)/safety");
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

        <Text style={styles.step}>Step 3 of 4</Text>
        <Text style={styles.title}>Workout Setup</Text>
        <Text style={styles.subtitle}>
          Let's customize your training plan
        </Text>

        {/* Equipment */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Available Equipment</Text>
          {EQUIPMENT_OPTIONS.map((option) => (
            <Pressable
              key={option.id}
              style={[
                styles.optionCard,
                equipment === option.id && styles.optionCardActive,
              ]}
              onPress={() => {
                setEquipment(option.id);
                setError(null);
              }}
            >
              <View style={styles.optionIcon}>
                <MaterialIcons
                  name={option.icon as any}
                  size={28}
                  color={equipment === option.id ? "#122017" : "#39E079"}
                />
              </View>
              <View style={styles.optionInfo}>
                <Text
                  style={[
                    styles.optionLabel,
                    equipment === option.id && styles.optionLabelActive,
                  ]}
                >
                  {option.label}
                </Text>
                <Text
                  style={[
                    styles.optionDesc,
                    equipment === option.id && styles.optionDescActive,
                  ]}
                >
                  {option.desc}
                </Text>
              </View>
              {equipment === option.id && (
                <MaterialIcons name="check-circle" size={24} color="#122017" />
              )}
            </Pressable>
          ))}
        </View>

        {/* Days Per Week */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Training Frequency</Text>
          <View style={styles.grid}>
            {DAYS_PER_WEEK.map((day) => (
              <Pressable
                key={day.id}
                style={[
                  styles.dayCard,
                  daysPerWeek === day.id && styles.dayCardActive,
                ]}
                onPress={() => {
                  setDaysPerWeek(day.id);
                  setError(null);
                }}
              >
                <Text
                  style={[
                    styles.dayText,
                    daysPerWeek === day.id && styles.dayTextActive,
                  ]}
                >
                  {day.label}
                </Text>
              </Pressable>
            ))}
          </View>
        </View>

        {/* Program Duration */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Program Duration</Text>
          {PROGRAM_DURATION.map((duration) => (
            <Pressable
              key={duration.id}
              style={[
                styles.durationCard,
                programDuration === duration.id && styles.durationCardActive,
              ]}
              onPress={() => {
                setProgramDuration(duration.id);
                setError(null);
              }}
            >
              <View style={styles.durationInfo}>
                <Text
                  style={[
                    styles.durationLabel,
                    programDuration === duration.id && styles.durationLabelActive,
                  ]}
                >
                  {duration.label}
                </Text>
                <Text
                  style={[
                    styles.durationDesc,
                    programDuration === duration.id && styles.durationDescActive,
                  ]}
                >
                  {duration.desc}
                </Text>
              </View>
              {programDuration === duration.id && (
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
  optionCard: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    borderRadius: 12,
    backgroundColor: "#193322",
    borderWidth: 2,
    borderColor: "#326744",
    marginBottom: 12,
  },
  optionCardActive: {
    backgroundColor: "#39E079",
    borderColor: "#39E079",
  },
  optionIcon: {
    marginRight: 16,
  },
  optionInfo: {
    flex: 1,
  },
  optionLabel: {
    fontSize: 18,
    fontWeight: "700",
    color: "#ffffff",
    marginBottom: 4,
  },
  optionLabelActive: {
    color: "#122017",
  },
  optionDesc: {
    fontSize: 14,
    color: "#9ca3af",
  },
  optionDescActive: {
    color: "#122017",
    opacity: 0.7,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
  },
  dayCard: {
    width: "30%",
    paddingVertical: 16,
    borderRadius: 12,
    backgroundColor: "#193322",
    borderWidth: 2,
    borderColor: "#326744",
    alignItems: "center",
  },
  dayCardActive: {
    backgroundColor: "#39E079",
    borderColor: "#39E079",
  },
  dayText: {
    fontSize: 16,
    fontWeight: "700",
    color: "#ffffff",
  },
  dayTextActive: {
    color: "#122017",
  },
  durationCard: {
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
  durationCardActive: {
    backgroundColor: "#39E079",
    borderColor: "#39E079",
  },
  durationInfo: {
    flex: 1,
  },
  durationLabel: {
    fontSize: 18,
    fontWeight: "700",
    color: "#ffffff",
    marginBottom: 4,
  },
  durationLabelActive: {
    color: "#122017",
  },
  durationDesc: {
    fontSize: 14,
    color: "#9ca3af",
  },
  durationDescActive: {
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