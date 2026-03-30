export const calculateStreak = (journalEntries) => {
  if (!journalEntries || journalEntries.length === 0) return 0;

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const entryDates = journalEntries
    .map((e) => {
      const d = new Date(e.createdAt);
      d.setHours(0, 0, 0, 0);
      return d.getTime();
    })
    .filter((v, i, arr) => arr.indexOf(v) === i)
    .sort((a, b) => b - a);

  if (entryDates.length === 0) return 0;

  const todayTime = today.getTime();
  const yesterdayTime = todayTime - 86400000;

  if (entryDates[0] !== todayTime && entryDates[0] !== yesterdayTime) return 0;

  let streak = 1;
  for (let i = 1; i < entryDates.length; i++) {
    const expected = entryDates[i - 1] - 86400000;
    if (entryDates[i] === expected) {
      streak++;
    } else {
      break;
    }
  }

  return streak;
};

export const hasLoggedToday = (journalEntries) => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return journalEntries.some((e) => {
    const d = new Date(e.createdAt);
    d.setHours(0, 0, 0, 0);
    return d.getTime() === today.getTime();
  });
};

export const getStreakMessage = (streak) => {
  if (streak === 0) return 'Start your streak today!';
  if (streak === 1) return 'Great start! Keep going!';
  if (streak < 5) return 'You are building momentum!';
  if (streak < 10) return 'You are on a roll!';
  if (streak < 20) return 'Incredible consistency!';
  return 'You are unstoppable!';
};
