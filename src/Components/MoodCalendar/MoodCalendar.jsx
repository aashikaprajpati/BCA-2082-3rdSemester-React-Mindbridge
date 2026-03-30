import { useState } from 'react';
import { useMood } from '../../context/MoodContext';
import { getEmotionById } from '../../utils/emotionConfig';
import {
  getDaysInMonth,
  getFirstDayOfMonth,
  formatMonthYear,
  isToday,
  isFuture,
} from '../../utils/dateHelpers';
import EmotionDropdown from '../EmotionDropDown/EmotionDropdown';
import styles from './MoodCalendar.module.css';

const DAY_LABELS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

const MoodCalendar = () => {
  const { setMoodForDay, getMoodsForMonth } = useMood();
  const now = new Date();
  const [year, setYear] = useState(now.getFullYear());
  const [month, setMonth] = useState(now.getMonth());
  const [openDay, setOpenDay] = useState(null);

  const daysInMonth = getDaysInMonth(year, month);
  const firstDay = getFirstDayOfMonth(year, month);
  const monthMoods = getMoodsForMonth(year, month);

  const prevMonth = () => {
    if (month === 0) { setYear(y => y - 1); setMonth(11); }
    else setMonth(m => m - 1);
    setOpenDay(null);
  };

  const nextMonth = () => {
    if (month === 11) { setYear(y => y + 1); setMonth(0); }
    else setMonth(m => m + 1);
    setOpenDay(null);
  };

  const handleDayClick = (day) => {
    if (isFuture(year, month, day)) return;
    setOpenDay(openDay === day ? null : day);
  };

  const handleSelect = (day, emotionId) => {
    setMoodForDay(year, month, day, emotionId);
    setOpenDay(null);
  };

  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <span className={styles.monthTitle}>{formatMonthYear(year, month)}</span>
        <div className={styles.controls}>
          <span className={styles.hint}>Click a day to log your mood</span>
          <div className={styles.navBtns}>
            <button className={styles.navBtn} onClick={prevMonth}>&#8592;</button>
            <button className={styles.navBtn} onClick={nextMonth}>&#8594;</button>
          </div>
        </div>
      </div>

      <div className={styles.dayLabels}>
        {DAY_LABELS.map((d) => (
          <div key={d} className={styles.dayLabel}>{d}</div>
        ))}
      </div>

      <div className={styles.grid}>
        {Array.from({ length: firstDay }).map((_, i) => (
          <div key={`empty-${i}`} className={styles.empty} />
        ))}

        {Array.from({ length: daysInMonth }, (_, i) => i + 1).map((day) => {
          const emotionId = monthMoods[day];
          const emotion = emotionId ? getEmotionById(emotionId) : null;
          const today = isToday(year, month, day);
          const future = isFuture(year, month, day);

          return (
            <div
              key={day}
              className={`${styles.cell} ${today ? styles.today : ''} ${future ? styles.future : ''}`}
              style={emotion ? {
                background: emotion.bgColor,
                borderColor: emotion.borderColor,
                color: emotion.textColor,
              } : {}}
              onClick={() => handleDayClick(day)}
            >
              {emotion && (
                <span
                  className={styles.moodIcon}
                  dangerouslySetInnerHTML={{ __html: emotion.icon(16) }}
                />
              )}
              <span className={styles.dayNum}>{day}</span>

              {openDay === day && (
                <EmotionDropdown
                  onSelect={(id) => handleSelect(day, id)}
                  onClose={() => setOpenDay(null)}
                />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default MoodCalendar;
