#  MindBridge

> *A Calming Mood Tracker & Journaling Web App built with React*

---

## Student Information

* Name: Aashika Prajapati
* Roll Number: 1
* Program: BCA
* Semester / Year: 3rd Semester / 2026

---

## Instructor Information

* **Instructor Name: Dipak Shrestha
* **Course Title: React Development
* **College Name: Samriddhi College

---

## Project Overview

> MindBridge is a desktop first React Single Page Application (SPA) designed to help users understand and track their emotional wellbeing.
> Users can log daily moods on an interactive calendar, write and manage personal journal entries, and stay motivated through a Duolingo style streak system.
> The app includes a monthly mood pie chart, a cycling affirmations popup, and a full journal CRUD system all persisted with localStorage.
> The main goal is to provide a calming, soft toned digital space for daily emotional reflection.

---

## Objectives

* Build a fully component-based React application following real-world architecture
* Implement global state management using Context API and custom hooks
* Understand localStorage persistence with useEffect and useState
* Design a clean, accessible, and calming UI using CSS Modules
* Apply CRUD operations, event handling, conditional rendering, and list rendering

---

## Technologies Used

### Frontend

* React 18
* JavaScript (ES6+)
* CSS Modules
* Google Fonts (Lora + DM Sans)

### State Management

* React Context API (MoodContext)
* Custom Hook (useLocalStorage)

### Build Tool

* Vite

### Other Tools

* Git & GitHub
* `react-icons` (for SVG icons)
* Hand-crafted inline SVG illustrations

---

## Key Features

* Mood Calendar — Click any day to log one of 6 illustrated emotions; days fill with their mood colour
* Monthly Pie Chart — Live SVG pie chart showing emotional breakdown for the current month
* Streak Tracker — Duolingo-style streak counter that rewards consecutive days of journaling
* Journal — Write, edit, delete, and search through past entries with full validation
* Affirmations Popup — Animated modal cycling through 15 handwritten affirmations
* LocalStorage Persistence — All mood data and journal entries survive page refreshes

---

## Screens / Modules

* Home Page — Mood Calendar, Pie Chart, Streak Banner, Affirmation Box, Recent Entries
* Journal Page — Full entry list with search, new entry editor, edit/delete actions
* AffirmationPopup — Overlay modal with flower illustration and cycling affirmations
* EmotionDropdown — Click-triggered dropdown per calendar day with 6 mood options

---

## Installation & Setup

```bash
# Clone repository
git clone https://github.com/yourusername/mindbridge.git

# Go to project folder
cd mindbridge

# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## Project Structure

```
/src
├── assets/
│
├── Components/
│   ├── AffirmationPopUp/
│   │   ├── AffirmationPopup.jsx
│   │   └── AffirmationPopup.module.css
│   ├── EmotionDropDown/
│   │   ├── EmotionDropdown.jsx
│   │   └── EmotionDropdown.module.css
│   ├── EmptyState/
│   │   ├── EmptyState.jsx
│   │   └── EmptyState.module.css
│   ├── EntryCard/
│   │   ├── EntryCard.jsx
│   │   └── EntryCard.module.css
│   ├── EntryEditor/
│   │   ├── EntryEditor.jsx
│   │   └── EntryEditor.module.css
│   ├── MoodCalendar/
│   │   ├── MoodCalendar.jsx
│   │   └── MoodCalendar.module.css
│   ├── MoodPieChart/
│   │   ├── MoodPieChart.jsx
│   │   └── MoodPieChart.module.css
│   └── StreakBanner/
│       ├── StreakBanner.jsx
│       └── StreakBanner.module.css
│
├── context/
│   └── MoodContext.jsx
│
├── hooks/
│   └── useLocalStorage.js
│
├── Pages/
│   ├── HomePage/
│   │   ├── HomePage.jsx
│   │   └── HomePage.module.css
│   └── JournalPage/
│       ├── JournalPage.jsx
│       └── JournalPage.module.css
│
├── utils/
│   ├── affirations.js
│   ├── dateHelpers.js
│   ├── emotionConfig.js
│   └── streakHelpers.js
│
├── App.jsx
├── App.module.css
├── main.jsx
└── index.css
```

---

## React Concepts Applied

| Concept | Where Used |
|---|---|
| `useState` | Open/close dropdowns, popup, edit mode, search input |
| `useEffect` | Sync state to localStorage on every change; load on mount |
| `Context API` | `MoodContext` — global moods, journal entries, streak, page |
| Custom Hook | `useLocalStorage` — encapsulates get/set/persist logic |
| Props | `EntryCard` receives `entry`, `onEdit`, `compact` from parent |
| Conditional Rendering | Show `EmptyState`, pie chart only if moods exist, edit mode toggle |
| List Rendering (`.map`) | Calendar days, journal cards, emotion dropdown options |
| Event Handling | `onClick`, `onChange`, custom handlers (`addJournalEntry`, `setMoodForDay`) |

---

## Emotion Moods Available

| Mood | Colour |
|---|---|
| 😊 Happy | Golden Yellow `#F9D98A` |
| 😢 Sad | Steel Blue `#A8C8E8` |
| ⚡ Overstimulated | Lavender `#C9B8E8` |
| 🌊 Overwhelmed | Dusty Rose `#E8B4B8` |
| 🔥 Rage | Terracotta `#F4A896` |
| ⛈️ Angry | Warm Amber `#F4C896` |

---

## State Management Overview

### Global State — `MoodContext.jsx`

```js
moodData        // { "2026-2-28": "happy" } — all logged moods
journalEntries  // [{ id, text, date, createdAt }] — all entries
currentPage     // "home" | "journal"
streak          // computed from journalEntries via streakHelpers.js
```

### Local State — per component

```js
openDay         // MoodCalendar — which day picker is open
editEntry       // HomePage / JournalPage — entry currently being edited
showAffirm      // HomePage — controls AffirmationPopup visibility
search          // JournalPage — live search filter string
text / error    // EntryEditor — textarea value + validation message
index           // AffirmationPopup — current affirmation index
```

---

## LocalStorage Implementation

```js
// hooks/useLocalStorage.js
const useLocalStorage = (key, initialValue) => {
  const [value, setValue] = useState(() => {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : initialValue;
  });

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);

  return [value, setValue];
};
```

**Keys used:**
- `mb_mood_data` — mood logged per day
- `mb_journal` — all journal entries array

---

## GitHub & Live Demo

* GitHub Repository: [https://github.com/aashikaprajpati/mindbridge]
* Live URL:(https://bca-react-2082-moodtracker-pe6cxoz3d-aashikaprajpatis-projects.vercel.app/))

---

## Testing

* Verified mood logging persists correctly after page refresh
* Tested streak counter resets when a day is skipped
* Checked empty input validation in `EntryEditor` (save blocked with error message)
* Confirmed dropdown closes on outside click via `document` event listener
* Tested pie chart renders only when at least one mood is logged
* Verified CRUD operations: create, read, edit, and delete journal entries

---

## Challenges Faced

* Dropdown positioning — Closing the mood picker when clicking outside required a `document.addEventListener('mousedown')` inside `useEffect`, cleaned up on unmount to avoid memory leaks
* LocalStorage stale closures — Wrapping `useState` + `useEffect` into a custom `useLocalStorage` hook solved the sync issue without repeating boilerplate
* Dual-mode EntryEditor — A single component needed to handle both "new entry" and "edit entry" modes; solved with a nullable `editEntry` prop (`null` = new, object = edit)
* Context vs local state — Deciding what belongs globally (moods, journal, streak) vs locally (dropdown open, popup visibility, search) required careful thought about component scope

---

## Future Enhancements

*  Add user authentication (Supabase / Firebase Auth) for private per-user data
*  Migrate from `localStorage` to a Node.js + PostgreSQL backend for multi-device sync
*  Build the **Progress Page** — weekly mood trends, longest streak, Recharts integration
*  Browser Notification API — gentle daily reminders to log mood and journal
*  Full mobile responsiveness with a bottom navigation bar
*  React Router v6 — replace `useState`-based navigation for proper deep-linking

---

## Acknowledgement

> I would like to thank Mr. Dipak Shrestha for their guidance and support throughout this project.
---

## Declaration

> I hereby declare that this project — MindBridge — is my original work and has been completed as part of my academic submission for the React Development course.
> All code, component architecture, and design decisions were made independently unless otherwise attributed.
