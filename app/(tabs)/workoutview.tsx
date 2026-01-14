import { useEffect } from "react";
import {
    StyleSheet,
    Text,
    View
} from "react-native";

export default function Workout() {

  useEffect(() => {

  }, []);

  return (
    <View>
        <Text>
            Coming soon
        </Text>
    </View>
  );
}


const styles = StyleSheet.create({
  // SCREEN
  container: {
    flex: 1,
    backgroundColor: "#0a0f0d",
  },

  // HEADER
  header: {
    paddingTop: 64,
    paddingBottom: 32,
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
  },
  headerContent: {
    paddingHorizontal: 20,
    alignItems: "center",
  },
  headerTitle: {
    color: "#fff",
    fontSize: 28,
    fontWeight: "900",
    marginBottom: 6,
  },
  headerSubtitle: {
    color: "rgba(255,255,255,0.75)",
    fontSize: 14,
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

  // CARDS
  card: {
    backgroundColor: "#1a1f1d",
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: "#2d3832",
  },
  cardSecondary: {
    backgroundColor: "#1a1f1d",
    borderRadius: 16,
    padding: 16,
    borderLeftWidth: 3,
    borderLeftColor: "#10b981",
  },
  cardTitle: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "800",
    marginBottom: 8,
  },
  cardText: {
    color: "#d1d5db",
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 16,
  },

  // BUTTONS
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
});
