import { useMood } from './context/MoodContext';
import HomePage from './Pages/HomePage/HomePage';
import JournalPage from './Pages/JournalPage/JournalPage';
import styles from './App.module.css';

const PenIcon = () => (
  <svg width="14" height="14" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M28 4 C28 4 20 6 14 14 L8 26 L14 28 L18 22 C24 16 30 10 28 4Z" fill="#C4B4E8" opacity="0.9"/>
    <path d="M8 26 L6 30 L10 28Z" fill="#9A8AB8"/>
  </svg>
);

const App = () => {
  const { currentPage, setCurrentPage } = useMood();

  return (
    <div className={styles.desktop}>
      {/* TOPBAR */}
      <header className={styles.topbar}>
        <div className={styles.brand}>
          <span className={styles.logo}>MindBridge</span>
          <span className={styles.tagline}>your feelings, understood</span>
        </div>

        <nav className={styles.nav}>
          <button
            className={`${styles.navLink} ${currentPage === 'home' ? styles.active : ''}`}
            onClick={() => setCurrentPage('home')}
          >
            Home
          </button>
          <button
            className={`${styles.navLink} ${currentPage === 'journal' ? styles.active : ''}`}
            onClick={() => setCurrentPage('journal')}
          >
            Journal
          </button>
          <button className={styles.navLink}>Progress</button>
        </nav>

        <div className={styles.dateLabel}>
          {new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
        </div>
      </header>

      {/* PAGES */}
      <main>
        {currentPage === 'home' && <HomePage />}
        {currentPage === 'journal' && <JournalPage />}
      </main>
    </div>
  );
};

export default App;
