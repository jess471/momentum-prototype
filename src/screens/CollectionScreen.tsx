import React, { useRef, useEffect, useState } from "react";
import { Animated, View, Text, ScrollView, TouchableOpacity, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import BadgeCard from "../components/BadgeCard";
import { mockBadges } from "../data/mockData";

type Filter = "all" | "earned" | "comeback";

export default function CollectionScreen() {
  const [filter, setFilter] = useState<Filter>("all");
  const headerAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(headerAnim, { toValue: 1, duration: 500, useNativeDriver: true }).start();
  }, []);

  const filtered = mockBadges.filter((b) => {
    if (filter === "earned") return b.earned && !b.isComeback;
    if (filter === "comeback") return b.isComeback;
    return true;
  });

  const earnedCount = mockBadges.filter((b) => b.earned).length;

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>

        {/* Header */}
        <Animated.View style={[styles.header, { opacity: headerAnim }]}>
          <Text style={styles.eyebrow}>YOUR COLLECTION</Text>
          <Text style={styles.title}>Badges &{"\n"}Comeback Cards</Text>
          <Text style={styles.sub}>
            Every badge tells your story. Comeback Cards are the rarest — earned by returning.
          </Text>
        </Animated.View>

        {/* Collection Summary */}
        <Animated.View style={{ opacity: headerAnim, marginHorizontal: 20, marginTop: 16 }}>
          <LinearGradient
            colors={["#12102A", "#101828"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.summaryCard}
          >
            <View style={styles.summaryRow}>
              <View style={styles.summaryItem}>
                <Text style={styles.summaryNum}>{earnedCount}</Text>
                <Text style={styles.summaryLabel}>Earned</Text>
              </View>
              <View style={styles.summaryDivider} />
              <View style={styles.summaryItem}>
                <Text style={[styles.summaryNum, { color: "#FFB344" }]}>
                  {mockBadges.filter((b) => b.isComeback && b.earned).length}
                </Text>
                <Text style={styles.summaryLabel}>Comeback Cards</Text>
              </View>
              <View style={styles.summaryDivider} />
              <View style={styles.summaryItem}>
                <Text style={[styles.summaryNum, { color: "#6E6B90" }]}>
                  {mockBadges.length - earnedCount}
                </Text>
                <Text style={styles.summaryLabel}>Locked</Text>
              </View>
            </View>
          </LinearGradient>
        </Animated.View>

        {/* Filter Tabs */}
        <Animated.View style={[styles.filterRow, { opacity: headerAnim }]}>
          {(["all", "earned", "comeback"] as Filter[]).map((f) => (
            <TouchableOpacity
              key={f}
              onPress={() => setFilter(f)}
              style={[styles.filterTab, filter === f && styles.filterTabActive]}
            >
              <Text style={[styles.filterText, filter === f && styles.filterTextActive]}>
                {f === "all" ? "All" : f === "earned" ? "Badges" : "Comeback"}
              </Text>
            </TouchableOpacity>
          ))}
        </Animated.View>

        {/* Comeback Card Spotlight */}
        {filter !== "earned" && (
          <View style={styles.spotlightSection}>
            <Text style={styles.sectionLabel}>✦ COMEBACK CARDS</Text>
            <Text style={styles.sectionSub}>
              These are never lost. Coming back earns you one — every time.
            </Text>
            <View style={styles.badgeGrid}>
              {filtered
                .filter((b) => b.isComeback)
                .map((badge, i) => (
                  <BadgeCard key={badge.id} badge={badge} index={i} />
                ))}
            </View>
          </View>
        )}

        {/* Badge Grid */}
        <View style={styles.badgesSection}>
          <Text style={styles.sectionLabel}>
            {filter === "comeback" ? "" : "ALL BADGES"}
          </Text>
          <View style={styles.badgeGrid}>
            {filtered
              .filter((b) => !b.isComeback)
              .map((badge, i) => (
                <BadgeCard key={badge.id} badge={badge} index={i} />
              ))}
          </View>
        </View>

        {/* Locked explanation */}
        <View style={styles.lockedNote}>
          <Text style={styles.lockedNoteText}>
            🔒 Locked badges are unlocked through actions — not time. Keep engaging with your Agent.
          </Text>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#0B0D17" },
  scroll: { paddingBottom: 40 },
  header: { paddingHorizontal: 20, paddingTop: 20, paddingBottom: 4 },
  eyebrow: {
    color: "#FFB344", fontSize: 10, fontWeight: "800",
    letterSpacing: 3, textTransform: "uppercase", marginBottom: 8,
  },
  title: { color: "#EEEAF8", fontSize: 32, fontWeight: "800", letterSpacing: -1, lineHeight: 38, marginBottom: 10 },
  sub: { color: "#6E6B90", fontSize: 14, lineHeight: 21 },
  summaryCard: {
    borderRadius: 18, padding: 20,
    borderWidth: 1, borderColor: "rgba(124, 111, 247, 0.2)",
  },
  summaryRow: { flexDirection: "row", justifyContent: "space-around", alignItems: "center" },
  summaryItem: { alignItems: "center" },
  summaryNum: { color: "#7C6FF7", fontSize: 28, fontWeight: "800", letterSpacing: -1 },
  summaryLabel: { color: "#6E6B90", fontSize: 11, marginTop: 4, textAlign: "center" },
  summaryDivider: { width: 1, height: 40, backgroundColor: "#1E2135" },
  filterRow: { flexDirection: "row", marginHorizontal: 20, marginTop: 20, gap: 10 },
  filterTab: {
    flex: 1, paddingVertical: 10, borderRadius: 10, alignItems: "center",
    backgroundColor: "#151828", borderWidth: 1, borderColor: "#1E2135",
  },
  filterTabActive: {
    backgroundColor: "rgba(124, 111, 247, 0.15)",
    borderColor: "rgba(124, 111, 247, 0.35)",
  },
  filterText: { color: "#6E6B90", fontSize: 13, fontWeight: "600" },
  filterTextActive: { color: "#7C6FF7" },
  spotlightSection: { marginTop: 24, paddingHorizontal: 20 },
  badgesSection: { marginTop: 24, paddingHorizontal: 20 },
  sectionLabel: {
    color: "#6E6B90", fontSize: 10, fontWeight: "700",
    letterSpacing: 2.5, textTransform: "uppercase", marginBottom: 6,
  },
  sectionSub: { color: "#6E6B90", fontSize: 13, lineHeight: 19, marginBottom: 16 },
  badgeGrid: { flexDirection: "row", flexWrap: "wrap", marginHorizontal: -6 },
  lockedNote: {
    marginHorizontal: 20, marginTop: 8, backgroundColor: "#151828",
    borderRadius: 14, padding: 16, borderWidth: 1, borderColor: "#1E2135",
  },
  lockedNoteText: { color: "#6E6B90", fontSize: 12, lineHeight: 18, textAlign: "center" },
});
