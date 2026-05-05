# MOMENTUM — A Gamification Prototype for The Winbox
### Built for Student Success Agency · Product Engagement Engineer Application

---

## The Idea

Most gamification systems punish the students who need support most.

When an at-risk student misses a few days and loses their streak, the platform
actively discourages them from coming back. MOMENTUM flips this completely.

**The core insight:** for the students SSA serves, the act of returning after
time away is itself an achievement. It should be celebrated — not penalized.

---

## The Three Pillars

### 1. The Signal — A Live Engagement Indicator
Each student has an animated "signal" visible to their Agent and school counselor.
When a student is active, it pulses brightly. As days of inactivity increase,
it dims quietly — automatically surfacing an outreach prompt to the assigned Agent.

This turns gamification into a **counselor workflow tool**, not just a student
novelty. The Signal bridges the student-facing app with the educator-side Winbox.

**What it measures:** Last active timestamp → Signal state → Agent alert trigger

### 2. The Quest Board — Three Personalized Weekly Quests
Three rotating quests are generated based on student context:
- **Post-Secondary** — connect with your Agent about your college list
- **Academic** — complete tutoring sessions in a subject you're struggling with
- **Wellbeing** — share a win from your week

Completing all three triggers a Weekly Legend bonus (+500 XP). Quests replace
generic logins with *purposeful, measurable engagement*. Every quest completion
is a data point on whether the student is progressing toward their post-secondary path.

**What it measures:** Quest completion rate by pillar, weekly completion rate, XP earned

### 3. Comeback Cards — Collectible Resilience Moments
When a student returns after 7+ days away, instead of a broken streak they receive:
- An animated Comeback Card added to their personal Collection
- A message: *"You're back. That took courage."*
- Double XP for the entire first session back
- Their Agent is notified of the return

These cards are **never lost**. They build into a personal collection of resilience
moments that students can share with their Agents and counselors. Over time, a
student's Comeback Cards tell a story of persistence that no GPA captures.

**What it measures:** Comeback rate (% of inactive students who return within 14 days),
average days-away before return, comeback sessions vs. non-comeback sessions.

---

## Why This Works for SSA

1. **Trauma-informed design** — The students SSA serves often disengage due to
   circumstances outside their control. Punishing that absence makes the product
   an obstacle, not a support.

2. **Serves the counselor workflow** — The Signal gives Agents actionable data
   without adding manual tracking overhead. It makes the gamification invisible
   to counselors while still benefiting them.

3. **Deeply measurable** — Every mechanic has a clear success metric. This is
   not engagement theater — it's designed to be evaluated and iterated.

4. **Fits the tech stack** — Built with React Native, Expo, NativeWind (TailwindCSS),
   and animated with React Native's Animated API. Clean drop-in to Expo's existing
   build pipeline.

---

## Running the Prototype

### Prerequisites
- Node.js 18+
- Expo CLI (`npm install -g expo-cli`)
- iOS Simulator, Android Emulator, or the **Expo Go** app on your phone

### Setup

```bash
# Install dependencies
npm install

# Start the development server
npx expo start
```

Then press `i` for iOS, `a` for Android, or scan the QR code with Expo Go.

To run in a web browser:
```bash
npx expo start --web
```

### What to Look For

1. **Dashboard (Home tab)** — The Comeback Card at the top, the animated XP bar,
   the live Signal pulse, and the Agent Kudo card.

2. **Quests tab** — The weekly progress banner, the three quest cards with different
   states (completed, in-progress, not started), and the quest pillar explainer.

3. **Collection tab** — The badge grid with earned/locked states, the Comeback Card
   with its shimmer animation, and the filter tabs.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | React Native + Expo SDK 51 |
| Styling | NativeWind v4 (TailwindCSS) |
| Navigation | React Navigation v6 (Bottom Tabs) |
| Animations | React Native Animated API |
| Gradients | expo-linear-gradient |
| Language | TypeScript |
| Backend | Ruby on Rails (not included — this is a UI prototype) |

---

## What I'd Measure (Post-Ship)

| Metric | Definition | Target |
|---|---|---|
| Comeback Rate | % of 7-day inactive students who return within 14 days | +25% vs. baseline |
| Quest Completion Rate | % of students completing all 3 weekly quests | >40% week 4 |
| Signal Response Rate | % of quiet signals that result in Agent outreach within 24h | >60% |
| Session-per-Return | Avg. sessions completed in 7 days after a comeback | >3 |

---

*Prototype built as part of a Product Engagement Engineer application to Student Success Agency.*
