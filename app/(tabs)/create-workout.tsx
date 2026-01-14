import { LoadingButton } from "@/src/components/LoadingButton";
import { api } from "@/src/services/api";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import {
    ActivityIndicator,
    StyleSheet,
    Text,
    View
} from "react-native";

export default function CreateWorkoutScreen() {
  const [info, setInfo] = useState<any>(null);
  const [loadingInfo, setLoadingInfo] = useState(true);
  const [creating, setCreating] = useState(false);

  useEffect(() => {
    const loadInfo = async () => {
      const res = await api.getWorkoutInfo();

      if (res.error) {
        alert(res.error);
        return;
      }

      setInfo(res.data);
      setLoadingInfo(false);
    };

    loadInfo();
  }, []);

  const handleCreateWorkout = async () => {
    try {
      setCreating(true);

      const res = await api.createWorkoutProgram();

      if (res.error || !res.data) {
        alert(res.error ?? "Failed to create workout");
        return;
      }
    router.replace(`/(workout)/view/${res.data.id}`);
    } finally {
      setCreating(false);
    }
  };

  if (loadingInfo) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#13ec5b" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Your AI Workout Plan</Text>
      <Text style={styles.subtitle}>
        Review your details before generating your plan
      </Text>

      <View style={styles.card}>
        <InfoRow label="Goal" value={info.goal} />
        <InfoRow label="Days per week" value={info.days_per_week} />
        <InfoRow label="Duration (weeks)" value={info.program_duration_weeks} />
        <InfoRow label="Equipment" value={info.equipment} />
        <InfoRow label="Experience" value={info.experience_level} />
      </View>

      <LoadingButton
        title="Create My AI Workout"
        loading={creating}
        onPress={handleCreateWorkout}
      />

      <Text style={styles.note}>
        This may take 5–10 seconds while we generate your plan.
      </Text>
    </View>
  );
}

function InfoRow({ label, value }: { label: string; value: string | number }) {
  return (
    <View style={styles.row}>
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.value}>{String(value)}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#102216",
    padding: 20,
  },
  center: {
    flex: 1,
    backgroundColor: "#102216",
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    fontSize: 28,
    fontWeight: "800",
    color: "#fff",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 15,
    color: "#9ca3af",
    marginBottom: 24,
  },
  card: {
    backgroundColor: "#193322",
    borderRadius: 16,
    padding: 16,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: "#326744",
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 8,
  },
  label: {
    color: "#9ca3af",
    fontSize: 14,
  },
  value: {
    color: "#ffffff",
    fontSize: 14,
    fontWeight: "700",
  },
  note: {
    textAlign: "center",
    marginTop: 16,
    fontSize: 13,
    color: "#6b7280",
  },
});
