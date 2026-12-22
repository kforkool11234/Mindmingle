const Goal = require('../models/Goal');
const MoodEntry = require('../models/MoodEntry');

const DAY_MS = 24 * 60 * 60 * 1000;

// Consecutive days (ending today or yesterday) with at least one mood check-in.
const currentStreak = (dates) => {
  const days = new Set(dates.map((d) => Math.floor(d.getTime() / DAY_MS)));
  let day = Math.floor(Date.now() / DAY_MS);
  if (!days.has(day)) day -= 1;
  let streak = 0;
  while (days.has(day)) {
    streak += 1;
    day -= 1;
  }
  return streak;
};

const getAchievements = async (req, res, next) => {
  try {
    const [moods, goals] = await Promise.all([
      MoodEntry.find({ userId: req.userId }).select('date'),
      Goal.find({ userId: req.userId }).select('progress target')
    ]);
    const streak = currentStreak(moods.map((m) => m.date));
    const completedGoals = goals.filter((g) => g.progress >= g.target).length;

    return res.status(200).json({
      streak,
      achievements: [
        { id: 'mindful-beginner', title: 'Mindful Beginner', description: 'Log your first mood', unlocked: moods.length > 0 },
        { id: 'streak', title: '3-Day Streak', description: 'Check in 3 days in a row', unlocked: streak >= 3 },
        { id: 'wellness-champion', title: 'Wellness Champion', description: 'Complete a goal', unlocked: completedGoals > 0 }
      ]
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { getAchievements, currentStreak };
