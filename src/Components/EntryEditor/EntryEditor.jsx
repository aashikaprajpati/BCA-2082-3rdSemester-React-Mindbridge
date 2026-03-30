import { useState } from 'react';
import { useMood } from '../../context/MoodContext';
import styles from './EntryEditor.module.css';

const EntryEditor = ({ editEntry = null, onDone }) => {
  const { addJournalEntry, updateJournalEntry } = useMood();
  const [text, setText] = useState(editEntry ? editEntry.text : '');
  const [error, setError] = useState('');

  const isEditing = !!editEntry;

  const handleSave = () => {
    if (!text.trim()) {
      setError('Please write something first.');
      return;
    }
    setError('');
    if (isEditing) {
      updateJournalEntry(editEntry.id, text);
    } else {
      addJournalEntry(text);
    }
    setText('');
    if (onDone) onDone();
  };

  const handleClear = () => {
    setText('');
    setError('');
    if (onDone && isEditing) onDone();
  };

  const handleChange = (e) => {
    setText(e.target.value);
    if (error) setError('');
  };

  return (
    <div className={`${styles.box} ${isEditing ? styles.editing : ''}`}>
      <textarea
        className={styles.textarea}
        value={text}
        onChange={handleChange}
        placeholder={
          isEditing
            ? 'Edit your entry...'
            : 'How are you feeling today? Write freely...'
        }
        rows={4}
      />
      {error && <p className={styles.error}>{error}</p>}
      <div className={styles.footer}>
        <span className={styles.charCount}>{text.length} chars</span>
        <div className={styles.btns}>
          <button className={styles.clearBtn} onClick={handleClear}>
            {isEditing ? 'Cancel' : 'Clear'}
          </button>
          <button className={styles.saveBtn} onClick={handleSave}>
            {isEditing ? 'Save changes' : 'Save entry'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default EntryEditor;
