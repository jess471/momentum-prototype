import React, { useRef, useEffect } from "react";
import { Animated, View, Text, ScrollView, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import SignalPulse from "../components/SignalPulse";
import XPBar from "../components/XPBar";
import { mockStudent } from "../data/mockData";

export default function DashboardScreen() {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(24)).current;

  const card1Anim = useRef(new Animated.Value(0)).current;
  const card2Anim = useRef(new Animated.Value(0)).current;
  const card3Anim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 500, useNativeDriver: true }),
      Animated.timing(slideAnim, { toValue: 0, duration: 500, useNativeDriver: true }),
    ]).start();

    Animated.stagger(150, [
      Animated.timing(card1Anim, { toValue: 1, duration: 500, delay: 200, useNativeDriver: true }),
      Animated.timing(card2Anim, { toValue: 1, duration: 500, delay: 200, useNativeDriver: true }),
      Animated.timing(card3Anim, { toValue: 1, duration: 500, delay: 200, useNativeDriver: true }),
    ]).start();
  }, []);

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>

        {/* Header */}
        <Animated.View style={[styles.header, { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }]}>
          <View style={styles.headerLeft}>
            <Text style={styles.greeting}>Good evening,</Text>
            <Text style={styles.name}>{mockStudent.name} 👋</Text>
          </View>
          <SignalPulse isActive={true} />
        </Animated.View>

        {/* ─── COMEBACK CARD ─── */}
        {/* This is the centrepiece of MOMENTUM — the card a returning student sees */}
        {/* instead of a broken streak. It reframes absence as courage, not failure. */}
        <Animated.View style={{ opacity: card1Anim }}>
          <LinearGradient
            colors={["#1E1258", "#122058", "#1E1258"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.comebackCard}
          >
            <View style={styles.comebackTopRow}>
              <View>
                <Text style={styles.comebackLabel}>✦  COMEBACK KID</Text>
                <Text style={styles.comebackHeadline}>
                  You're back.{"\n"}That took courage.
                </Text>
                <Text style={styles.comebackSub}>
                  Welcome back after {mockStudent.daysAway} days away.{"\n"}
                  Your Agent never stopped thinking about you.
                </Text>
              </View>
              <Text style={styles.comebackEmoji}>🔥</Text>
            </View>
            <View style={styles.comebackBonusRow}>
              <View style={styles.comebackBonusPill}>
                <Text style={styles.comebackBonusText}>+200 XP Comeback Bonus</Text>
              </View>
              <View style={styles.comebackCardPill}>
                <Text style={styles.comebackCardText}>Card Added to Collection</Text>
              </View>
            </View>
          </LinearGradient>
        </Animated.View>

        {/* ─── XP PROGRESS ─── */}
        <Animated.View style={[styles.xpCard, { opacity: card2Anim }]}>
          <View style={styles.xpTopRow}>
            <View>
              <Text style={styles.xpLabel}>YOUR LEVEL</Text>
              <Text style={styles.xpTitle}>
                Level {mockStudent.level} — {mockStudent.levelTitle}
              </Text>
            </View>
            <View style={styles.xpBadge}>
              <Text style={styles.xpBadgeText}>{mockStudent.xp.toLocaleString()} XP</Text>
            </View>
          </View>
          <XPBar current={mockStudent.xp} max={mockStudent.xpForNext} />
          <Text style={styles.xpHint}>
            {(mockStudent.xpForNext - mockStudent.xp).toLocaleString()} XP to Level{" "}
            {mockStudent.level + 1}
          </Text>
        </Animated.View>

        {/* ─── STATS ROW ─── */}
        <Animated.View style={[styles.statsRow, { opacity: card2Anim }]}>
          <View style={styles.statCard}>
            <Text style={[styles.statNum, { color: "#7C6FF7" }]}>{mockStudent.streak}</Text>
            <Text style={styles.statLabel}>Day Streak</Text>
            <Text style={styles.statEmoji}>🔥</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={[styles.statNum, { color: "#34D399" }]}>{mockStudent.questsCompleted}</Text>
            <Text style={styles.statLabel}>Quests Done</Text>
            <Text style={styles.statEmoji}>🎯</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={[styles.statNum, { color: "#FFB344" }]}>{mockStudent.badgeCount}</Text>
            <Text style={styles.statLabel}>Badges</Text>
            <Text style={styles.statEmoji}>🏆</Text>
          </View>
        </Animated.View>

        {/* ─── AGENT KUDO ─── */}
        {/* Agents send these — they show on the student's profile and create     */}
        {/* an emotional anchor to the platform that no points system can replicate */}
        <Animated.View style={[styles.kudoCard, { opacity: card3Anim }]}>
          <Text style={styles.kudoLabel}>💬  AGENT KUDO</Text>
          <Text style={styles.kudoText}>"{mockStudent.kudo.message}"</Text>
          <View style={styles.kudoAuthorRow}>
            <View style={styles.kudoAvatar}>
              <Text style={styles.kudoAvatarText}>{mockStudent.kudo.initials}</Text>
            </View>
            <View>
              <Text style={styles.kudoName}>{mockStudent.kudo.agent}</Text>
              <Text style={styles.kudoDate}>{mockStudent.kudo.date}</Text>
            </View>
          </View>
        </Animated.View>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#0B0D17" },
  scroll: { paddingBottom: 32 },
  header: {
    flexDirection: "row", justifyContent: "space-between", alignItems: "center",
    paddingHorizontal: 20, paddingTop: 16, paddingBottom: 4,
  },
  headerLeft: {},
  greeting: { color: "#6E6B90", fontSize: 13 },
  name: { color: "#EEEAF8", fontSize: 24, fontWeight: "800", letterSpacing: -0.5 },
  // Comeback
  comebackCard: {
    marginHorizontal: 20, marginTop: 16, borderRadius: 20,
    padding: 20, borderWidth: 1, borderColor: "rgba(124, 111, 247, 0.3)",
  },
  comebackTopRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start" },
  comebackLabel: {
    color: "#FFB344", fontSize: 10, fontWeight: "800", letterSpacing: 2,
    textTransform: "uppercase", marginBottom: 8,
  },
  comebackHeadline: {
    color: "#EEEAF8", fontSize: 20, fontWeight: "800", lineHeight: 26, marginBottom: 8,
  },
  comebackSub: { color: "#A8A4E8", fontSize: 13, lineHeight: 19 },
  comebackEmoji: { fontSize: 42, marginTop: -4 },
  comebackBonusRow: { flexDirection: "row", flexWrap: "wrap", gap: 8, marginTop: 16 },
  comebackBonusPill: {
    backgroundColor: "rgba(255, 179, 68, 0.15)", borderRadius: 100,
    paddingHorizontal: 12, paddingVertical: 5,
    borderWidth: 1, borderColor: "rgba(255, 179, 68, 0.3)",
  },
  comebackBonusText: { color: "#FFB344", fontSize: 12, fontWeight: "700" },
  comebackCardPill: {
    backgroundColor: "rgba(124, 111, 247, 0.15)", borderRadius: 100,
    paddingHorizontal: 12, paddingVertical: 5,
    borderWidth: 1, borderColor: "rgba(124, 111, 247, 0.3)",
  },
  comebackCardText: { color: "#7C6FF7", fontSize: 12, fontWeight: "600" },
  // XP
  xpCard: {
    marginHorizontal: 20, marginTop: 14, backgroundColor: "#151828",
    borderRadius: 18, padding: 18, borderWidth: 1, borderColor: "#1E2135",
  },
  xpTopRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 14 },
  xpLabel: { color: "#6E6B90", fontSize: 10, letterSpacing: 2, textTransform: "uppercase", marginBottom: 3 },
  xpTitle: { color: "#EEEAF8", fontSize: 16, fontWeight: "700" },
  xpBadge: {
    backgroundColor: "rgba(124, 111, 247, 0.15)", borderRadius: 10,
    paddingHorizontal: 12, paddingVertical: 6,
    borderWidth: 1, borderColor: "rgba(124, 111, 247, 0.25)",
  },
  xpBadgeText: { color: "#7C6FF7", fontWeight: "700", fontSize: 13 },
  xpHint: { color: "#6E6B90", fontSize: 11, marginTop: 8 },
  // Stats
  statsRow: { flexDirection: "row", marginHorizontal: 20, marginTop: 14, gap: 12 },
  statCard: {
    flex: 1, backgroundColor: "#151828", borderRadius: 16,
    padding: 16, alignItems: "center",
    borderWidth: 1, borderColor: "#1E2135",
  },
  statNum: { fontSize: 28, fontWeight: "800", letterSpacing: -1 },
  statLabel: { color: "#6E6B90", fontSize: 11, marginTop: 2, textAlign: "center" },
  statEmoji: { fontSize: 18, marginTop: 4 },
  // Kudo
  kudoCard: {
    marginHorizontal: 20, marginTop: 14, backgroundColor: "#151828",
    borderRadius: 18, padding: 18, borderWidth: 1, borderColor: "#1E2135",
  },
  kudoLabel: { color: "#6E6B90", fontSize: 10, letterSpacing: 2, textTransform: "uppercase", marginBottom: 12 },
  kudoText: { color: "#EEEAF8", fontSize: 14, fontStyle: "italic", lineHeight: 22, marginBottom: 14 },
  kudoAuthorRow: { flexDirection: "row", alignItems: "center", gap: 10 },
  kudoAvatar: {
    width: 34, height: 34, borderRadius: 17,
    backgroundColor: "#7C6FF7", alignItems: "center", justifyContent: "center",
  },
  kudoAvatarText: { color: "#fff", fontSize: 12, fontWeight: "700" },
  kudoName: { color: "#A8A4E8", fontSize: 13, fontWeight: "600" },
  kudoDate: { color: "#6E6B90", fontSize: 11 },
});
