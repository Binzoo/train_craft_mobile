import { api } from "@/src/services/api";
import { LinearGradient } from 'expo-linear-gradient'; // Install: expo install expo-linear-gradient
import { useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import {
    ActivityIndicator,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

export default function WorkoutViewScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [program, setProgram] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [expandedExercises, setExpandedExercises] = useState<Set<string>>(new Set());

  useEffect(() => {
    const loadProgram = async () => {
      const res = await api.getWorkoutProgram(id);

      if (res.error) {
        alert(res.error);
        return;
      }

      setProgram(res.data);
      setLoading(false);
    };

    loadProgram();
  }, [id]);

  const toggleExercise = (exerciseKey: string) => {
    setExpandedExercises(prev => {
      const newSet = new Set(prev);
      if (newSet.has(exerciseKey)) {
        newSet.delete(exerciseKey);
      } else {
        newSet.add(exerciseKey);
      }
      return newSet;
    });
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#10b981" />
        <Text style={styles.loadingText}>Loading your workout...</Text>
      </View>
    );
  }

  const totalExercises = program.weeks.reduce((acc: number, week: any) => 
    acc + week.days.reduce((dayAcc: number, day: any) => 
      dayAcc + (day.exercises?.length || 0), 0
    ), 0
  );

  const totalWorkouts = program.weeks.reduce((acc: number, week: any) => 
    acc + week.days.filter((d: any) => !d.rest_day).length, 0
  );

  return (
    <ScrollView 
      style={styles.container}
      showsVerticalScrollIndicator={false}
    >
      {/* HERO HEADER */}
      <LinearGradient
        colors={['#064e3b', '#065f46', '#047857']}
        style={styles.heroHeader}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <View style={styles.heroContent}>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>✨ AI GENERATED</Text>
          </View>
          
          <Text style={styles.heroGoal}>
            {program.goal.replace("_", " ").toUpperCase()}
          </Text>
          
          <Text style={styles.heroSubtitle}>
            Your personalized training program
          </Text>

          {/* Stats Row */}
          <View style={styles.statsContainer}>
            <StatPill icon="📅" label="Duration" value={`${program.duration_weeks}w`} />
            <StatPill icon="🔥" label="Frequency" value={`${program.days_per_week}x/wk`} />
            <StatPill icon="💪" label="Exercises" value={totalExercises} />
          </View>
        </View>
      </LinearGradient>

      {/* QUICK STATS CARDS */}
      <View style={styles.quickStats}>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>{totalWorkouts}</Text>
          <Text style={styles.statLabel}>Total Workouts</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>{totalExercises}</Text>
          <Text style={styles.statLabel}>Total Exercises</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>
            {Math.round((totalExercises / totalWorkouts) * 10) / 10}
          </Text>
          <Text style={styles.statLabel}>Avg per Day</Text>
        </View>
      </View>

      {/* WEEKS */}
      {program.weeks.map((week: any) => (
        <View key={week.week} style={styles.weekSection}>
          <View style={styles.weekHeader}>
            <Text style={styles.weekTitle}>Week {week.week}</Text>
            <View style={styles.weekBadge}>
              <Text style={styles.weekBadgeText}>
                {week.days.filter((d: any) => !d.rest_day).length} workouts
              </Text>
            </View>
          </View>

          {week.days.map((day: any) => (
            <View key={day.day} style={styles.dayCard}>
              {/* Day Header */}
              <View style={styles.dayHeaderRow}>
                <View style={styles.dayNumberBadge}>
                  <Text style={styles.dayNumber}>{day.day}</Text>
                </View>
                
                <View style={styles.dayInfo}>
                  <Text style={styles.dayTitle}>Day {day.day}</Text>
                  {day.focus && (
                    <View style={styles.focusBadge}>
                      <Text style={styles.focusText}>{day.focus}</Text>
                    </View>
                  )}
                </View>

                {!day.rest_day && (
                  <View style={styles.exerciseCount}>
                    <Text style={styles.exerciseCountText}>
                      {day.exercises.length}
                    </Text>
                    <Text style={styles.exerciseCountLabel}>exercises</Text>
                  </View>
                )}
              </View>

              {/* Rest Day or Exercises */}
              {day.rest_day ? (
                <View style={styles.restDayCard}>
                  <Text style={styles.restEmoji}>😴</Text>
                  <Text style={styles.restTitle}>Rest & Recovery</Text>
                  <Text style={styles.restSubtitle}>
                    Your muscles grow during rest
                  </Text>
                </View>
              ) : (
                <View style={styles.exercisesList}>
                  {day.exercises.map((ex: any, idx: number) => {
                    const exerciseKey = `${week.week}-${day.day}-${ex.id}`;
                    const isExpanded = expandedExercises.has(exerciseKey);
                    
                    return (
                      <Pressable
                        key={ex.id}
                        onPress={() => toggleExercise(exerciseKey)}
                        style={styles.exerciseCard}
                      >
                        {/* Exercise Number Badge */}
                        <View style={styles.exerciseNumber}>
                          <Text style={styles.exerciseNumberText}>{idx + 1}</Text>
                        </View>

                        {/* Exercise Content */}
                        <View style={styles.exerciseContent}>
                          <Text style={styles.exerciseName}>{ex.name}</Text>

                          {/* Stats Pills */}
                          <View style={styles.exerciseStats}>
                            <View style={[styles.statPill, styles.setsPill]}>
                              <Text style={styles.statPillLabel}>SETS</Text>
                              <Text style={styles.statPillValue}>{ex.sets}</Text>
                            </View>
                            <View style={[styles.statPill, styles.repsPill]}>
                              <Text style={styles.statPillLabel}>REPS</Text>
                              <Text style={styles.statPillValue}>{ex.reps}</Text>
                            </View>
                            <View style={[styles.statPill, styles.restPill]}>
                              <Text style={styles.statPillLabel}>REST</Text>
                              <Text style={styles.statPillValue}>{ex.rest_seconds}s</Text>
                            </View>
                          </View>

                          {/* Expandable Details */}
                          {isExpanded && (
                            <View style={styles.expandedSection}>
                              {/* Video Link */}
                              {ex.video_url && (
                                <TouchableOpacity style={styles.videoButton}>
                                  <Text style={styles.videoIcon}>▶️</Text>
                                  <Text style={styles.videoText}>Watch Tutorial</Text>
                                </TouchableOpacity>
                              )}

                              {/* Instructions */}
                              {ex.instructions && (
                                <View style={styles.instructionsBox}>
                                  <Text style={styles.instructionsTitle}>
                                    📋 Instructions
                                  </Text>
                                  <Text style={styles.instructionsText}>
                                    {ex.instructions}
                                  </Text>
                                </View>
                              )}

                              {/* Common Mistakes */}
                              {Array.isArray(ex.common_mistakes) && ex.common_mistakes.length > 0 && (
                                <View style={styles.mistakesBox}>
                                  <Text style={styles.mistakesTitle}>
                                    ⚠️ Common Mistakes
                                  </Text>
                                  {ex.common_mistakes.map((mistake: string, i: number) => (
                                    <Text key={i} style={styles.mistakeItem}>
                                      • {mistake}
                                    </Text>
                                  ))}
                                </View>
                              )}
                            </View>
                          )}

                          {/* Expand Indicator */}
                          <View style={styles.expandIndicator}>
                            <Text style={styles.expandText}>
                              {isExpanded ? 'Tap to collapse' : 'Tap for details'}
                            </Text>
                            <Text style={styles.expandArrow}>
                              {isExpanded ? '▲' : '▼'}
                            </Text>
                          </View>
                        </View>
                      </Pressable>
                    );
                  })}
                </View>
              )}
            </View>
          ))}
        </View>
      ))}

      {/* Bottom Padding */}
      <View style={styles.bottomPadding} />
    </ScrollView>
  );
}

// Helper Components
function StatPill({ icon, label, value }: { icon: string; label: string; value: string | number }) {
  return (
    <View style={styles.statPillContainer}>
      <Text style={styles.statPillIcon}>{icon}</Text>
      <View>
        <Text style={styles.statPillValue}>{value}</Text>
        <Text style={styles.statPillLabel}>{label}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0a0f0d",
  },
  center: {
    flex: 1,
    backgroundColor: "#0a0f0d",
    justifyContent: "center",
    alignItems: "center",
  },
  loadingText: {
    color: "#6b7280",
    marginTop: 12,
    fontSize: 14,
  },

  // HERO HEADER
  heroHeader: {
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 32,
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
  },
  heroContent: {
    alignItems: "center",
  },
  badge: {
    backgroundColor: "rgba(255, 255, 255, 0.2)",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    marginBottom: 16,
  },
  badgeText: {
    color: "#fff",
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 1,
  },
  heroGoal: {
    fontSize: 32,
    fontWeight: "900",
    color: "#fff",
    marginBottom: 8,
    textAlign: "center",
  },
  heroSubtitle: {
    color: "rgba(255, 255, 255, 0.8)",
    fontSize: 15,
    marginBottom: 24,
  },
  statsContainer: {
    flexDirection: "row",
    gap: 12,
  },
  statPillContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255, 255, 255, 0.15)",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 12,
    gap: 8,
  },
  statPillIcon: {
    fontSize: 20,
  },
  statPillValue: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "800",
  },
  statPillLabel: {
    color: "rgba(255, 255, 255, 0.7)",
    fontSize: 10,
    fontWeight: "600",
  },

  // QUICK STATS
  quickStats: {
    flexDirection: "row",
    paddingHorizontal: 16,
    marginTop: -20,
    gap: 12,
    marginBottom: 24,
  },
  statCard: {
    flex: 1,
    backgroundColor: "#1a1f1d",
    borderRadius: 16,
    padding: 16,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#2d3832",
  },
  statNumber: {
    fontSize: 28,
    fontWeight: "900",
    color: "#10b981",
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 11,
    color: "#6b7280",
    fontWeight: "600",
  },

  // WEEK SECTION
  weekSection: {
    marginBottom: 32,
    paddingHorizontal: 16,
  },
  weekHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  weekTitle: {
    fontSize: 24,
    fontWeight: "900",
    color: "#fff",
  },
  weekBadge: {
    backgroundColor: "#10b981",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  weekBadgeText: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "700",
  },

  // DAY CARD
  dayCard: {
    backgroundColor: "#1a1f1d",
    borderRadius: 20,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#2d3832",
  },
  dayHeaderRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
    gap: 12,
  },
  dayNumberBadge: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: "#10b981",
    justifyContent: "center",
    alignItems: "center",
  },
  dayNumber: {
    fontSize: 22,
    fontWeight: "900",
    color: "#fff",
  },
  dayInfo: {
    flex: 1,
  },
  dayTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: "#fff",
    marginBottom: 4,
  },
  focusBadge: {
    backgroundColor: "#065f46",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    alignSelf: "flex-start",
  },
  focusText: {
    color: "#10b981",
    fontSize: 12,
    fontWeight: "700",
  },
  exerciseCount: {
    alignItems: "center",
  },
  exerciseCountText: {
    fontSize: 20,
    fontWeight: "900",
    color: "#10b981",
  },
  exerciseCountLabel: {
    fontSize: 10,
    color: "#6b7280",
  },

  // REST DAY
  restDayCard: {
    alignItems: "center",
    paddingVertical: 24,
  },
  restEmoji: {
    fontSize: 48,
    marginBottom: 12,
  },
  restTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#fff",
    marginBottom: 4,
  },
  restSubtitle: {
    fontSize: 14,
    color: "#6b7280",
  },

  // EXERCISES LIST
  exercisesList: {
    gap: 12,
  },
  exerciseCard: {
    flexDirection: "row",
    backgroundColor: "#0f1411",
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: "#1f2923",
    gap: 12,
  },
  exerciseNumber: {
    width: 32,
    height: 32,
    borderRadius: 10,
    backgroundColor: "#065f46",
    justifyContent: "center",
    alignItems: "center",
  },
  exerciseNumberText: {
    color: "#10b981",
    fontSize: 16,
    fontWeight: "900",
  },
  exerciseContent: {
    flex: 1,
  },
  exerciseName: {
    fontSize: 16,
    fontWeight: "800",
    color: "#fff",
    marginBottom: 10,
  },
  exerciseStats: {
    flexDirection: "row",
    gap: 8,
    marginBottom: 8,
  },
  statPill: {
    flex: 1,
    borderRadius: 10,
    padding: 8,
    alignItems: "center",
  },
  setsPill: {
    backgroundColor: "#1e3a8a",
  },
  repsPill: {
    backgroundColor: "#065f46",
  },
  restPill: {
    backgroundColor: "#9a3412",
  },
  statPillLabel2: {
    fontSize: 9,
    fontWeight: "700",
    color: "rgba(255, 255, 255, 0.6)",
    marginBottom: 2,
  },
  expandIndicator: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 8,
    gap: 6,
  },
  expandText: {
    fontSize: 11,
    color: "#6b7280",
  },
  expandArrow: {
    fontSize: 10,
    color: "#10b981",
  },

  // EXPANDED SECTION
  expandedSection: {
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: "#1f2923",
    gap: 12,
  },
  videoButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#1e40af",
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 10,
    gap: 8,
  },
  videoIcon: {
    fontSize: 14,
  },
  videoText: {
    color: "#fff",
    fontSize: 13,
    fontWeight: "700",
  },
  instructionsBox: {
    backgroundColor: "#1a1f1d",
    borderRadius: 10,
    padding: 12,
    borderLeftWidth: 3,
    borderLeftColor: "#10b981",
  },
  instructionsTitle: {
    fontSize: 13,
    fontWeight: "700",
    color: "#10b981",
    marginBottom: 6,
  },
  instructionsText: {
    fontSize: 13,
    color: "#d1d5db",
    lineHeight: 20,
  },
  mistakesBox: {
    backgroundColor: "#1a1f1d",
    borderRadius: 10,
    padding: 12,
    borderLeftWidth: 3,
    borderLeftColor: "#dc2626",
  },
  mistakesTitle: {
    fontSize: 13,
    fontWeight: "700",
    color: "#ef4444",
    marginBottom: 6,
  },
  mistakeItem: {
    fontSize: 12,
    color: "#fca5a5",
    marginBottom: 4,
    lineHeight: 18,
  },

  bottomPadding: {
    height: 40,
  },
});