import { useState } from 'react';
import { useMood } from '../../context/MoodContext';
import EntryCard from '../../Components/EntryCard/EntryCard';
import EntryEditor from '../../Components/EntryEditor/EntryEditor';
import EmptyState from '../../Components/EmptyState/EmptyState';
import styles from './JournalPage.module.css';

const BackIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M15 6 L9 12 L15 18" stroke="#a89888" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const JournalPage = () => {
  const { journalEntries, setCurrentPage } = useMood();
  const [editEntry, setEditEntry] = useState(null);
  const [search, setSearch] = useState('');

  const filtered = journalEntries.filter((e) =>
    e.text.toLowerCase().includes(search.toLowerCase()) ||
    e.date.toLowerCase().includes(search.toLowerCase())
  );

  const handleEdit = (entry) => {
    setEditEntry(entry);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleEditorDone = () => {
    setEditEntry(null);
  };

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <button className={styles.backBtn} onClick={() => setCurrentPage('home')}>
          <BackIcon /> Back
        </button>
        <h1 className={styles.title}>My Journal</h1>
        <div className={styles.count}>{journalEntries.length} entries</div>
      </div>

      <div className={styles.content}>
        {/* NEW / EDIT ENTRY */}
        <EntryEditor
          editEntry={editEntry}
          onDone={handleEditorDone}
        />

        {/* SEARCH */}
        {journalEntries.length > 0 && (
          <div className={styles.searchWrap}>
            <input
              className={styles.search}
              type="text"
              placeholder="Search entries..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        )}

        {/* ENTRIES */}
        {filtered.length === 0 ? (
          journalEntries.length === 0 ? (
            <EmptyState
              message="No entries yet. Write your first one above."
              icon="journal"
            />
          ) : (
            <EmptyState
              message={`No entries matching "${search}".`}
              icon="journal"
            />
          )
        ) : (
          <div className={styles.list}>
            {filtered.map((entry) => (
              <EntryCard
                key={entry.id}
                entry={entry}
                onEdit={handleEdit}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default JournalPage;
