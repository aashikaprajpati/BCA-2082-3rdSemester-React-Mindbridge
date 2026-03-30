import { useMood } from '../../context/MoodContext';
import { getStreakMessage } from '../../utils/streakHelpers';
import { EMOTIONS } from '../../utils/emotionConfig';
import styles from './StreakBanner.module.css';

const FlameIcon = () => (
  <svg width="36" height="44" viewBox="0 0 40 48" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path
      d="M20 2 C20 2 28 12 26 20 C30 16 30 10 28 6 C36 12 38 22 34 30 C32 36 26 42 20 46 C14 42 8 36 6 30 C2 22 4 12 12 6 C10 10 10 16 14 20 C12 12 20 2 20 2Z"
      fill="#E8834a" opacity="0.9"
    />
    <path
      d="M20 18 C20 18 24 24 22 29 C24 27 25 23 24 20 C27 23 27 28 25 32 C23 35 20 38 20 38 C17 35 14 32 15 28 C13 25 14 21 17 19 C16 21 16 24 18 26 C17 22 20 18 20 18Z"
      fill="#FFF0D4" opacity="0.8"
    />
  </svg>
);

const EmotionKey = () => (
  <div className={styles.emotionKey}>
    {EMOTIONS.map((e) => (
      <div
        key={e.id}
        className={styles.emoPill}
        style={{ background: e.bgColor }}
      >
        <div className={styles.emoSwatch} style={{ background: e.color }} />
        <span style={{ color: e.textColor }}>{e.name.length > 9 ? e.name.slice(0, 9) : e.name}</span>
      </div>
    ))}
  </div>
);

const StreakBanner = () => {
  const { streak } = useMood();
  const message = getStreakMessage(streak);

  return (
    <div className={styles.wrapper}>
      <div className={styles.streakCard}>
        <FlameIcon />
        <div>
          <div className={styles.streakNum}>{streak}</div>
          <div className={styles.streakSub}>day streak</div>
          <div className={styles.streakMsg}>{message}</div>
        </div>
      </div>

      <div className={styles.keySection}>
        <div className={styles.sectionTitle}>Emotion key</div>
        <EmotionKey />
      </div>
    </div>
  );
};

export default StreakBanner;
