import React, { useRef, useEffect } from "react";
import { Animated, View, Text, ScrollView, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import QuestCard from "../components/QuestCard";
import { mockQuests } from "../data/mockData";

export default function QuestsScreen() {
  const headerAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(headerAnim, {
      toValue: 1,
      duration: 500,
      useNativeDriver: true,
    }).start();
  }, []);

  const completed = mockQuests.filter((q) => q.completed).length;
  const total = mockQuests.length;
  const pct = (completed / total) * 100;

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>

        {/* Header */}
        <Animated.View style={[styles.header, { opacity: headerAnim }]}>
          <Text style={styles.eyebrow}>THIS WEEK</Text>
          <Text style={styles.title}>Your Quest{"\n"}Board</Text>
          <Text style={styles.sub}>
            Quests are tailored to your goals. Complete all three for a weekly bonus.
          </Text>
        </Animated.View>

        {/* Weekly Progress Banner */}
        <Animated.View style={[styles.bannerWrap, { opacity: headerAnim }]}>
          <LinearGradient
            colors={["#1A1030", "#101A30"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.banner}
          >
            <View style={styles.bannerRow}>
              <View>
                <Text style={styles.bannerLabel}>WEEKLY PROGRESS</Text>
                <Text style={styles.bannerValue}>
                  {completed}/{total} Quests Complete
                </Text>
              </View>
              <View style={styles.bonusPill}>
                <Text style={styles.bonusPillText}>+500 XP Bonus</Text>
                <Text style={styles.bonusPillSub}>complete all 3</Text>
              </View>
            </View>
            <View style={styles.bannerTrack}>
              <LinearGradient
                colors={["#7C6FF7", "#3DD6F5"]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={[styles.bannerFill, { width: `${pct}%` as any }]}
              />
            </View>
            <Text style={styles.bannerHint}>
              {completed === total
                ? "🎉 All quests done! Bonus XP awarded."
                : `${total - completed} quest${total - completed === 1 ? "" : "s"} left this week`}
            </Text>
          </LinearGradient>
        </Animated.View>

        {/* Quest Cards */}
        <View style={styles.questsSection}>
          <Text style={styles.sectionLabel}>ACTIVE QUESTS</Text>
          {mockQuests.map((quest, i) => (
            <QuestCard key={quest.id} quest={quest} index={i} />
          ))}
        </View>

        {/* How quests work */}
        <View style={styles.explainerCard}>
          <Text style={styles.explainerTitle}>How quests work</Text>
          <View style={styles.explainerRow}>
            <Text style={styles.explainerEmoji}>🎓</Text>
            <Text style={styles.explainerText}>
              <Text style={styles.bold}>Post-Secondary</Text> quests connect you to your future.
            </Text>
          </View>
          <View style={styles.explainerRow}>
            <Text style={styles.explainerEmoji}>📚</Text>
            <Text style={styles.explainerText}>
              <Text style={styles.bold}>Academic</Text> quests help you grow in the classroom.
            </Text>
          </View>
          <View style={styles.explainerRow}>
            <Text style={styles.explainerEmoji}>💪</Text>
            <Text style={styles.explainerText}>
              <Text style={styles.bold}>Wellbeing</Text> quests keep you grounded and heard.
            </Text>
          </View>
          <Text style={styles.explainerNote}>
            New quests every Monday. Your Agent personalizes them based on your goals.
          </Text>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#0B0D17" },
  scroll: { paddingBottom: 32 },
  header: { paddingHorizontal: 20, paddingTop: 20, paddingBottom: 4 },
  eyebrow: {
    color: "#7C6FF7", fontSize: 10, fontWeight: "800",
    letterSpacing: 3, textTransform: "uppercase", marginBottom: 8,
  },
  title: { color: "#EEEAF8", fontSize: 32, fontWeight: "800", letterSpacing: -1, lineHeight: 38, marginBottom: 10 },
  sub: { color: "#6E6B90", fontSize: 14, lineHeight: 21 },
  bannerWrap: { marginHorizontal: 20, marginTop: 20 },
  banner: { borderRadius: 18, padding: 18, borderWidth: 1, borderColor: "rgba(124, 111, 247, 0.2)" },
  bannerRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 14 },
  bannerLabel: { color: "#6E6B90", fontSize: 10, letterSpacing: 2, textTransform: "uppercase", marginBottom: 4 },
  bannerValue: { color: "#EEEAF8", fontSize: 18, fontWeight: "700" },
  bonusPill: {
    backgroundColor: "rgba(255, 179, 68, 0.12)", borderRadius: 12,
    padding: 10, alignItems: "center",
    borderWidth: 1, borderColor: "rgba(255, 179, 68, 0.25)",
  },
  bonusPillText: { color: "#FFB344", fontSize: 12, fontWeight: "800" },
  bonusPillSub: { color: "#6E6B90", fontSize: 10, marginTop: 2 },
  bannerTrack: { height: 6, backgroundColor: "#1E2135", borderRadius: 999, overflow: "hidden", marginBottom: 10 },
  bannerFill: { height: "100%", borderRadius: 999 },
  bannerHint: { color: "#6E6B90", fontSize: 12 },
  questsSection: { marginTop: 24 },
  sectionLabel: {
    color: "#6E6B90", fontSize: 10, fontWeight: "700",
    letterSpacing: 2.5, textTransform: "uppercase",
    marginHorizontal: 20, marginBottom: 14,
  },
  explainerCard: {
    marginHorizontal: 20, marginTop: 6, backgroundColor: "#151828",
    borderRadius: 16, padding: 18, borderWidth: 1, borderColor: "#1E2135",
  },
  explainerTitle: { color: "#EEEAF8", fontSize: 14, fontWeight: "700", marginBottom: 14 },
  explainerRow: { flexDirection: "row", alignItems: "flex-start", marginBottom: 10, gap: 10 },
  explainerEmoji: { fontSize: 18 },
  explainerText: { color: "#6E6B90", fontSize: 13, lineHeight: 19, flex: 1 },
  bold: { color: "#A8A4E8", fontWeight: "600" },
  explainerNote: {
    color: "#6E6B90", fontSize: 12, lineHeight: 18, marginTop: 8,
    paddingTop: 12, borderTopWidth: 1, borderTopColor: "#1E2135",
  },
});
