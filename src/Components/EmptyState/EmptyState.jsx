import styles from './EmptyState.module.css';

const EmptyState = ({ message = 'Nothing here yet.', icon = 'leaf' }) => {
  const icons = {
    leaf: (
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
          d="M24 8 C24 8 38 10 40 26 C40 34 34 40 24 42 C20 36 18 28 22 20 C18 24 16 30 18 36 C12 32 10 24 14 16 C16 10 24 8 24 8Z"
          fill="#B5C9B1" opacity="0.7"
        />
        <path
          d="M24 42 L24 28"
          stroke="#8aaa86" strokeWidth="1.5" strokeLinecap="round"
        />
      </svg>
    ),
    journal: (
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="10" y="8" width="28" height="34" rx="4" fill="#E8E0F4" opacity="0.7"/>
        <rect x="10" y="8" width="4" height="34" rx="2" fill="#C4B4E8" opacity="0.6"/>
        <line x1="18" y1="18" x2="34" y2="18" stroke="#b5a8d4" strokeWidth="1.5" strokeLinecap="round"/>
        <line x1="18" y1="24" x2="34" y2="24" stroke="#b5a8d4" strokeWidth="1.5" strokeLinecap="round"/>
        <line x1="18" y1="30" x2="28" y2="30" stroke="#b5a8d4" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
  };

  return (
    <div className={styles.wrapper}>
      <div className={styles.iconWrap}>{icons[icon] || icons.leaf}</div>
      <p className={styles.message}>{message}</p>
    </div>
  );
};

export default EmptyState;
