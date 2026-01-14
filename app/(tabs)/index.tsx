import { LinearGradient } from "expo-linear-gradient";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View
} from "react-native";

export default function HomeScreen() {
  // Mock program data (UI only)
  const program = {
    goal: "build_muscle",
    duration_weeks: 8,
    days_per_week: 4,
    today: {
      day: 1,
      focus: "Full Body",
      exercises: 6,
    },
  };

  const greeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good morning";
    if (hour < 18) return "Good afternoon";
    return "Good evening";
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* HERO HEADER */}
      <LinearGradient
        colors={["#064e3b", "#065f46", "#047857"]}
        style={styles.heroHeader}
      >
        <View style={styles.heroContent}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>AT</Text>
          </View>

          <Text style={styles.greetingText}>{greeting()}</Text>
          <Text style={styles.userName}>Alex Thompson</Text>

          {/* STATS PILLS */}
          <View style={styles.statsRow}>
            <StatPill icon="🎯" value={program.goal.replace("_", " ")} />
            <StatPill icon="📅" value={`${program.duration_weeks} weeks`} />
            <StatPill icon="🔥" value={`${program.days_per_week}x / week`} />
          </View>
        </View>
      </LinearGradient>

      {/* TODAY CARD */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Today’s Workout</Text>

        <View style={styles.mainCard}>
          <View style={styles.cardHeader}>
            <View style={styles.dayBadge}>
              <Text style={styles.dayBadgeText}>DAY {program.today.day}</Text>
            </View>
            <View style={styles.focusBadge}>
              <Text style={styles.focusText}>{program.today.focus}</Text>
            </View>
          </View>

          <Text style={styles.cardTitle}>
            {program.today.exercises} Exercises
          </Text>

          <Pressable style={styles.primaryButton}>
            <Text style={styles.primaryButtonText}>
              Start Today’s Workout
            </Text>
          </Pressable>
        </View>
      </View>

      {/* AI INSIGHT */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>AI Insight</Text>

        <View style={styles.insightCard}>
          <Text style={styles.insightText}>
            “Your recovery looks optimal today. This session is perfectly
            timed for strength gains.”
          </Text>
          <Text style={styles.insightAuthor}>TrainCraft AI Coach</Text>
        </View>
      </View>

      {/* ACTIONS */}
      <View style={styles.actionsRow}>
        <Pressable style={styles.secondaryButton}>
          <Text style={styles.secondaryButtonText}>📅 View Full Plan</Text>
        </Pressable>
        <Pressable style={styles.secondaryButton}>
          <Text style={styles.secondaryButtonText}>🔄 Regenerate</Text>
        </Pressable>
      </View>

      <View style={{ height: 40 }} />
    </ScrollView>
  );
}

// Small stat pill component
function StatPill({ icon, value }: { icon: string; value: string }) {
  return (
    <View style={styles.statPill}>
      <Text style={styles.statIcon}>{icon}</Text>
      <Text style={styles.statValue}>{value}</Text>
    </View>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0a0f0d",
  },

  // HERO
  heroHeader: {
    paddingTop: 64,
    paddingBottom: 32,
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
  },
  heroContent: {
    alignItems: "center",
    paddingHorizontal: 20,
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 20,
    backgroundColor: "#10b981",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
  },
  avatarText: {
    color: "#fff",
    fontSize: 24,
    fontWeight: "900",
  },
  greetingText: {
    color: "rgba(255,255,255,0.7)",
    fontSize: 14,
  },
  userName: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "900",
    marginBottom: 20,
  },

  statsRow: {
    flexDirection: "row",
    gap: 10,
  },
  statPill: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255,255,255,0.15)",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 12,
    gap: 6,
  },
  statIcon: {
    fontSize: 16,
  },
  statValue: {
    color: "#fff",
    fontSize: 13,
    fontWeight: "700",
  },

  // SECTIONS
  section: {
    paddingHorizontal: 16,
    marginTop: 24,
  },
  sectionTitle: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "900",
    marginBottom: 12,
  },

  // MAIN CARD
  mainCard: {
    backgroundColor: "#1a1f1d",
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: "#2d3832",
  },
  cardHeader: {
    flexDirection: "row",
    gap: 8,
    marginBottom: 12,
  },
  dayBadge: {
    backgroundColor: "#10b981",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  dayBadgeText: {
    color: "#0a0f0d",
    fontWeight: "900",
    fontSize: 11,
  },
  focusBadge: {
    backgroundColor: "#065f46",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  focusText: {
    color: "#10b981",
    fontWeight: "700",
    fontSize: 11,
  },
  cardTitle: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "900",
    marginBottom: 16,
  },

  primaryButton: {
    backgroundColor: "#10b981",
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: "center",
  },
  primaryButtonText: {
    color: "#0a0f0d",
    fontSize: 16,
    fontWeight: "900",
  },

  // INSIGHT
  insightCard: {
    backgroundColor: "#1a1f1d",
    borderRadius: 16,
    padding: 16,
    borderLeftWidth: 3,
    borderLeftColor: "#10b981",
  },
  insightText: {
    color: "#d1d5db",
    fontSize: 14,
    lineHeight: 20,
    fontStyle: "italic",
  },
  insightAuthor: {
    color: "#10b981",
    fontSize: 12,
    fontWeight: "700",
    marginTop: 8,
  },

  // ACTIONS
  actionsRow: {
    flexDirection: "row",
    gap: 12,
    paddingHorizontal: 16,
    marginTop: 24,
  },
  secondaryButton: {
    flex: 1,
    backgroundColor: "#1a1f1d",
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#2d3832",
  },
  secondaryButtonText: {
    color: "#fff",
    fontSize: 13,
    fontWeight: "700",
  },
});
