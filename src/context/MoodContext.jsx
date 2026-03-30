import { createContext, useContext, useState } from 'react';
import useLocalStorage from '../hooks/useLocalStorage';
import { calculateStreak, hasLoggedToday } from '../utils/streakHelpers';
import { formatDate } from '../utils/dateHelpers';

const MoodContext = createContext(null);

export const MoodProvider = ({ children }) => {
  const [moodData, setMoodData] = useLocalStorage('mb_mood_data', {});
  const [journalEntries, setJournalEntries] = useLocalStorage('mb_journal', []);
  const [currentPage, setCurrentPage] = useState('home');

  // Mood CRUD
  const setMoodForDay = (year, month, day, emotionId) => {
    const key = `${year}-${month}-${day}`;
    setMoodData((prev) => ({ ...prev, [key]: emotionId }));
  };

  const getMoodForDay = (year, month, day) => {
    const key = `${year}-${month}-${day}`;
    return moodData[key] || null;
  };

  const getMoodsForMonth = (year, month) => {
    const result = {};
    Object.entries(moodData).forEach(([key, value]) => {
      const [y, m, d] = key.split('-').map(Number);
      if (y === year && m === month) {
        result[d] = value;
      }
    });
    return result;
  };

  // Journal CRUD
  const addJournalEntry = (text) => {
    const entry = {
      id: Date.now(),
      text: text.trim(),
      date: formatDate(new Date()),
      createdAt: new Date().toISOString(),
    };
    setJournalEntries((prev) => [entry, ...prev]);
    return entry;
  };

  const updateJournalEntry = (id, newText) => {
    setJournalEntries((prev) =>
      prev.map((e) =>
        e.id === id ? { ...e, text: newText.trim(), updatedAt: new Date().toISOString() } : e
      )
    );
  };

  const deleteJournalEntry = (id) => {
    setJournalEntries((prev) => prev.filter((e) => e.id !== id));
  };

  // Streak
  const streak = calculateStreak(journalEntries);
  const loggedToday = hasLoggedToday(journalEntries);

  return (
    <MoodContext.Provider
      value={{
        moodData,
        journalEntries,
        currentPage,
        setCurrentPage,
        setMoodForDay,
        getMoodForDay,
        getMoodsForMonth,
        addJournalEntry,
        updateJournalEntry,
        deleteJournalEntry,
        streak,
        loggedToday,
      }}
    >
      {children}
    </MoodContext.Provider>
  );
};

export const useMood = () => {
  const context = useContext(MoodContext);
  if (!context) throw new Error('useMood must be used within MoodProvider');
  return context;
};

export default MoodContext;
