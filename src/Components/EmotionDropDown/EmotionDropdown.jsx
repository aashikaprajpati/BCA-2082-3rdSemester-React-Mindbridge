import { useEffect, useRef } from 'react';
import { EMOTIONS } from '../../utils/emotionConfig';
import styles from './EmotionDropdown.module.css';

const EmotionDropdown = ({ onSelect, onClose, position = 'below' }) => {
  const ref = useRef(null);

  useEffect(() => {
    const handleClick = (e) => {
      if (ref.current && !ref.current.contains(e.target)) onClose();
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, [onClose]);

  return (
    <div
      ref={ref}
      className={`${styles.dropdown} ${position === 'above' ? styles.above : styles.below}`}
    >
      {EMOTIONS.map((emotion) => (
        <button
          key={emotion.id}
          className={styles.option}
          onClick={(e) => {
            e.stopPropagation();
            onSelect(emotion.id);
            onClose();
          }}
        >
          <span
            dangerouslySetInnerHTML={{ __html: emotion.icon(20) }}
            className={styles.icon}
          />
          <span className={styles.label}>{emotion.name}</span>
          <span
            className={styles.swatch}
            style={{ background: emotion.color }}
          />
        </button>
      ))}
    </div>
  );
};

export default EmotionDropdown;
