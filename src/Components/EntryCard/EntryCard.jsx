import { useMood } from '../../context/MoodContext';
import styles from './EntryCard.module.css';

const EditIcon = () => (
  <svg width="13" height="13" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M14 3 L17 6 L8 15 L4 16 L5 12Z" stroke="#a89888" strokeWidth="1.4" strokeLinejoin="round"/>
    <path d="M12 5 L15 8" stroke="#a89888" strokeWidth="1.4" strokeLinecap="round"/>
  </svg>
);

const TrashIcon = () => (
  <svg width="13" height="13" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="5" y="7" width="10" height="10" rx="2" stroke="#c48888" strokeWidth="1.4"/>
    <path d="M8 7 V5 H12 V7" stroke="#c48888" strokeWidth="1.4" strokeLinejoin="round"/>
    <line x1="3" y1="7" x2="17" y2="7" stroke="#c48888" strokeWidth="1.4" strokeLinecap="round"/>
    <line x1="8" y1="10" x2="8" y2="14" stroke="#c48888" strokeWidth="1.2" strokeLinecap="round"/>
    <line x1="12" y1="10" x2="12" y2="14" stroke="#c48888" strokeWidth="1.2" strokeLinecap="round"/>
  </svg>
);

const EntryCard = ({ entry, onEdit, compact = false }) => {
  const { deleteJournalEntry } = useMood();

  const preview = compact && entry.text.length > 75
    ? entry.text.slice(0, 75) + '...'
    : entry.text;

  return (
    <div className={`${styles.card} ${compact ? styles.compact : ''}`}>
      <div className={styles.date}>{entry.date}</div>
      <div className={styles.text}>{preview}</div>
      <div className={styles.actions}>
        <button className={styles.editBtn} onClick={() => onEdit(entry)}>
          <EditIcon /> Edit
        </button>
        <button className={styles.deleteBtn} onClick={() => deleteJournalEntry(entry.id)}>
          <TrashIcon /> Delete
        </button>
      </div>
    </div>
  );
};

export default EntryCard;
