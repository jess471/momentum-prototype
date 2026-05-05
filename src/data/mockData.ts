export const mockStudent = {
  name: "Jordan",
  level: 7,
  levelTitle: "Rising Star",
  xp: 3250,
  xpForNext: 4000,
  streak: 4,
  questsCompleted: 14,
  badgeCount: 9,
  daysAway: 9,
  kudo: {
    message:
      "Jordan's curiosity about computer science is genuinely inspiring. You asked exactly the right questions today — keep that energy.",
    agent: "Ms. Rivera",
    date: "Today",
    initials: "MR",
  },
};

export type Quest = {
  id: string;
  title: string;
  description: string;
  pillar: string;
  pillarEmoji: string;
  xpReward: number;
  progress: number;
  total: number;
  completed: boolean;
  completedDate?: string;
};

export const mockQuests: Quest[] = [
  {
    id: "1",
    title: "Check In With Your Future",
    description:
      "Have a conversation with your Agent about one school on your college list.",
    pillar: "Post-Secondary",
    pillarEmoji: "🎓",
    xpReward: 150,
    progress: 1,
    total: 1,
    completed: true,
    completedDate: "Yesterday",
  },
  {
    id: "2",
    title: "Knowledge Sprint",
    description:
      "Complete 2 tutoring sessions in any subject this week.",
    pillar: "Academic",
    pillarEmoji: "📚",
    xpReward: 200,
    progress: 1,
    total: 2,
    completed: false,
  },
  {
    id: "3",
    title: "Share a Win",
    description:
      "Tell your Agent about one thing that went well this week — big or small.",
    pillar: "Wellbeing",
    pillarEmoji: "💪",
    xpReward: 100,
    progress: 0,
    total: 1,
    completed: false,
  },
];

export type Badge = {
  id: string;
  name: string;
  emoji: string;
  description: string;
  earned: boolean;
  date?: string;
  special?: boolean;
  isComeback?: boolean;
};

export const mockBadges: Badge[] = [
  {
    id: "1",
    name: "First Conversation",
    emoji: "💬",
    description: "Had your very first chat with an Agent.",
    earned: true,
    date: "Oct 3",
  },
  {
    id: "2",
    name: "Comeback Kid",
    emoji: "🔥",
    description: "Returned after time away. That took real courage.",
    earned: true,
    date: "Today",
    special: true,
    isComeback: true,
  },
  {
    id: "3",
    name: "Night Owl",
    emoji: "🦉",
    description: "Connected with your Agent after 8pm.",
    earned: true,
    date: "Oct 8",
  },
  {
    id: "4",
    name: "Knowledge Sprint",
    emoji: "📚",
    description: "Completed 3 tutoring sessions in a single week.",
    earned: true,
    date: "Oct 12",
  },
  {
    id: "5",
    name: "Goal Setter",
    emoji: "🎯",
    description: "Created your post-secondary goal with your Agent.",
    earned: true,
    date: "Oct 15",
  },
  {
    id: "6",
    name: "Top Performer",
    emoji: "⭐",
    description: "Ranked in the top 10 of your school's monthly leaderboard.",
    earned: false,
  },
  {
    id: "7",
    name: "College Ready",
    emoji: "🎓",
    description: "Explored 5+ colleges with your Agent.",
    earned: false,
  },
  {
    id: "8",
    name: "Mentor's Choice",
    emoji: "👑",
    description: "Received a Kudo from your Agent.",
    earned: false,
  },
  {
    id: "9",
    name: "30-Day Legend",
    emoji: "🏆",
    description: "Maintained a 30-day engagement streak.",
    earned: false,
  },
];
