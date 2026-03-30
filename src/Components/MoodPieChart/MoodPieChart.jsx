import { useMood } from '../../context/MoodContext';
import { EMOTIONS, getEmotionById } from '../../utils/emotionConfig';
import { formatMonthYear } from '../../utils/dateHelpers';
import styles from './MoodPieChart.module.css';

const MoodPieChart = ({ year, month }) => {
  const { getMoodsForMonth } = useMood();
  const monthMoods = getMoodsForMonth(year, month);

  const counts = {};
  EMOTIONS.forEach((e) => { counts[e.id] = 0; });
  Object.values(monthMoods).forEach((id) => {
    if (counts[id] !== undefined) counts[id]++;
  });

  const total = Object.values(counts).reduce((a, b) => a + b, 0);

  if (total === 0) {
    return (
      <div className={styles.card}>
        <p className={styles.empty}>No moods logged yet for {formatMonthYear(year, month)}.</p>
      </div>
    );
  }

  // Build pie slices
  const slices = [];
  const cx = 36, cy = 36, r = 28;
  let startAngle = -Math.PI / 2;

  EMOTIONS.forEach((emotion) => {
    const count = counts[emotion.id];
    if (!count) return;
    const angle = (count / total) * 2 * Math.PI;
    const x1 = cx + r * Math.cos(startAngle);
    const y1 = cy + r * Math.sin(startAngle);
    const x2 = cx + r * Math.cos(startAngle + angle);
    const y2 = cy + r * Math.sin(startAngle + angle);
    const largeArc = angle > Math.PI ? 1 : 0;
    slices.push({
      d: `M${cx},${cy}L${x1},${y1}A${r},${r},0,${largeArc},1,${x2},${y2}Z`,
      fill: emotion.color,
      emotion,
      pct: Math.round((count / total) * 100),
    });
    startAngle += angle;
  });

  return (
    <div className={styles.card}>
      <div className={styles.inner}>
        <svg width="72" height="72" viewBox="0 0 72 72" className={styles.pie}>
          {slices.map((s, i) => (
            <path key={i} d={s.d} fill={s.fill} />
          ))}
          <circle cx="36" cy="36" r="14" fill="#fff" />
        </svg>
        <div className={styles.legend}>
          {slices.map((s, i) => (
            <div key={i} className={styles.legendItem}>
              <div className={styles.dot} style={{ background: s.fill }} />
              <span className={styles.name}>
                {s.emotion.name.length > 9 ? s.emotion.name.slice(0, 8) + '…' : s.emotion.name}
              </span>
              <span className={styles.pct}>{s.pct}%</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MoodPieChart;
