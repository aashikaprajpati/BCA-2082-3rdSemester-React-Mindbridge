import { useState } from 'react';
import { useMood } from '../../context/MoodContext';
import MoodCalendar from '../../Components/MoodCalendar/MoodCalendar';
import MoodPieChart from '../../Components/MoodPieChart/MoodPieChart';
import StreakBanner from '../../Components/StreakBanner/StreakBanner';
import EntryCard from '../../Components/EntryCard/EntryCard';
import EntryEditor from '../../Components/EntryEditor/EntryEditor';
import AffirmationPopup from '../../Components/AffirmationPopUp/AffirmationPopup';
import EmptyState from '../../Components/EmptyState/EmptyState';
import styles from './HomePage.module.css';

const PenIcon = () => (
  <svg width="16" height="16" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M28 4 C28 4 20 6 14 14 L8 26 L14 28 L18 22 C24 16 30 10 28 4Z" fill="#C4B4E8" opacity="0.9"/>
    <path d="M14 14 L18 18" stroke="#A494C8" strokeWidth="1.5" strokeLinecap="round"/>
    <path d="M8 26 L6 30 L10 28Z" fill="#9A8AB8"/>
  </svg>
);

const SparkleIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 2 L13.5 9 L20 8 L14.5 12 L18 19 L12 15 L6 19 L9.5 12 L4 8 L10.5 9Z" fill="#E8A4B4" opacity="0.85"/>
    <circle cx="19" cy="4" r="2" fill="#F4C8D4" opacity="0.7"/>
    <circle cx="5" cy="20" r="1.5" fill="#F4C8D4" opacity="0.6"/>
  </svg>
);

const FlowerIconSmall = () => (
  <svg width="44" height="44" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="24" cy="10" rx="5" ry="9" fill="#F4C8D4" opacity="0.9"/>
    <ellipse cx="24" cy="38" rx="5" ry="9" fill="#F4C8D4" opacity="0.9"/>
    <ellipse cx="10" cy="24" rx="9" ry="5" fill="#F4C8D4" opacity="0.9"/>
    <ellipse cx="38" cy="24" rx="9" ry="5" fill="#F4C8D4" opacity="0.9"/>
    <ellipse cx="14" cy="14" rx="5" ry="9" fill="#EEB8C8" opacity="0.85" transform="rotate(-45 14 14)"/>
    <ellipse cx="34" cy="14" rx="5" ry="9" fill="#EEB8C8" opacity="0.85" transform="rotate(45 34 14)"/>
    <ellipse cx="14" cy="34" rx="5" ry="9" fill="#EEB8C8" opacity="0.85" transform="rotate(45 14 34)"/>
    <ellipse cx="34" cy="34" rx="5" ry="9" fill="#EEB8C8" opacity="0.85" transform="rotate(-45 34 34)"/>
    <circle cx="24" cy="24" r="8" fill="#F9E4A0"/>
    <circle cx="24" cy="24" r="5" fill="#F0C84A" opacity="0.7"/>
  </svg>
);

const now = new Date();

const HomePage = () => {
  const { journalEntries, setCurrentPage } = useMood();
  const [showAffirmation, setShowAffirmation] = useState(false);
  const [editEntry, setEditEntry] = useState(null);

  const recentEntries = journalEntries.slice(0, 3);

  const handleEdit = (entry) => {
    setEditEntry(entry);
  };

  return (
    <div className={styles.layout}>
      {/* LEFT COLUMN */}
      <div className={styles.leftCol}>

        <div className={styles.section}>
          <div className={styles.sectionTitle}>Mood Calendar — {now.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</div>
          <MoodCalendar />
        </div>

        <div className={styles.twoCol}>
          <div>
            <div className={styles.sectionTitle}>This month</div>
            <MoodPieChart year={now.getFullYear()} month={now.getMonth()} />
          </div>
          <div>
            <div className={styles.sectionTitle}>Streak & emotions</div>
            <StreakBanner />
          </div>
        </div>

      </div>

      {/* RIGHT COLUMN */}
      <div className={styles.rightCol}>

        <div className={styles.actionBtns}>
          <button className={styles.journalBtn} onClick={() => setCurrentPage('journal')}>
            <PenIcon /> Journal
          </button>
          <button className={styles.affirmBtn} onClick={() => setShowAffirmation(true)}>
            <SparkleIcon /> Affirmations
          </button>
        </div>

        <div className={styles.sectionTitle}>Daily affirmation</div>
        <div className={styles.affirmBox}>
          <FlowerIconSmall />
          <p className={styles.affirmText}>
            "You are doing better than you think you are. Every small step counts."
          </p>
          <button className={styles.affirmMoreBtn} onClick={() => setShowAffirmation(true)}>
            <SparkleIcon /> Next affirmation
          </button>
        </div>

        <div className={styles.sectionTitle}>Recent journal entries</div>

        {editEntry && (
          <EntryEditor
            editEntry={editEntry}
            onDone={() => setEditEntry(null)}
          />
        )}

        {recentEntries.length === 0 ? (
          <EmptyState message="No entries yet. Start writing in your journal." icon="journal" />
        ) : (
          <div className={styles.entryList}>
            {recentEntries.map((entry) => (
              <EntryCard
                key={entry.id}
                entry={entry}
                onEdit={handleEdit}
                compact
              />
            ))}
          </div>
        )}

        <div className={styles.viewAll}>
          <span onClick={() => setCurrentPage('journal')}>
            View all journal entries →
          </span>
        </div>
      </div>

      {showAffirmation && (
        <AffirmationPopup onClose={() => setShowAffirmation(false)} />
      )}
    </div>
  );
};

export default HomePage;
