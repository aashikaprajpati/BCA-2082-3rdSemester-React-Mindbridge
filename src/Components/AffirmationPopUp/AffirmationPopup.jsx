import { useState } from 'react';
import { AFFIRMATIONS } from '../../utils/affirations';
import styles from './AffirmationPopup.module.css';

const FlowerIcon = () => (
  <svg width="64" height="64" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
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

const SparkleIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 2 L13.5 9 L20 8 L14.5 12 L18 19 L12 15 L6 19 L9.5 12 L4 8 L10.5 9Z" fill="#E8A4B4" opacity="0.85"/>
    <circle cx="19" cy="4" r="2" fill="#F4C8D4" opacity="0.7"/>
    <circle cx="5" cy="20" r="1.5" fill="#F4C8D4" opacity="0.6"/>
  </svg>
);

const AffirmationPopup = ({ onClose }) => {
  const [index, setIndex] = useState(0);

  const next = () => setIndex((i) => (i + 1) % AFFIRMATIONS.length);

  return (
    <div className={styles.overlay} onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className={styles.card}>
        <FlowerIcon />
        <p className={styles.text}>"{AFFIRMATIONS[index]}"</p>
        <div className={styles.btns}>
          <button className={styles.closeBtn} onClick={onClose}>Close</button>
          <button className={styles.nextBtn} onClick={next}>
            <SparkleIcon /> Another one
          </button>
        </div>
      </div>
    </div>
  );
};

export default AffirmationPopup;
