export const EMOTIONS = [
  {
    id: 'happy',
    name: 'Happy',
    color: '#F9D98A',
    borderColor: '#f0d466',
    bgColor: '#FFF5CC',
    textColor: '#6a5520',
    icon: (size = 28) => `
      <svg width="${size}" height="${size}" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="14" cy="14" r="9" fill="#F9D98A"/>
        <line x1="14" y1="3" x2="14" y2="6" stroke="#F0C44A" stroke-width="1.5" stroke-linecap="round"/>
        <line x1="14" y1="22" x2="14" y2="25" stroke="#F0C44A" stroke-width="1.5" stroke-linecap="round"/>
        <line x1="3" y1="14" x2="6" y2="14" stroke="#F0C44A" stroke-width="1.5" stroke-linecap="round"/>
        <line x1="22" y1="14" x2="25" y2="14" stroke="#F0C44A" stroke-width="1.5" stroke-linecap="round"/>
        <line x1="6.5" y1="6.5" x2="8.6" y2="8.6" stroke="#F0C44A" stroke-width="1.5" stroke-linecap="round"/>
        <line x1="19.4" y1="19.4" x2="21.5" y2="21.5" stroke="#F0C44A" stroke-width="1.5" stroke-linecap="round"/>
        <line x1="21.5" y1="6.5" x2="19.4" y2="8.6" stroke="#F0C44A" stroke-width="1.5" stroke-linecap="round"/>
        <line x1="8.6" y1="19.4" x2="6.5" y2="21.5" stroke="#F0C44A" stroke-width="1.5" stroke-linecap="round"/>
        <path d="M10.5 15.5 Q14 18 17.5 15.5" stroke="#8a7020" stroke-width="1.2" fill="none" stroke-linecap="round"/>
        <circle cx="11" cy="12" r="1" fill="#8a7020" opacity="0.5"/>
        <circle cx="17" cy="12" r="1" fill="#8a7020" opacity="0.5"/>
      </svg>`,
  },
  {
    id: 'sad',
    name: 'Sad',
    color: '#A8C8E8',
    borderColor: '#7aafd4',
    bgColor: '#DCE9F4',
    textColor: '#1a3a5a',
    icon: (size = 28) => `
      <svg width="${size}" height="${size}" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M22 14 A10 10 0 1 1 14 6 A7 7 0 0 0 22 14Z" fill="#A8C8E8" opacity="0.9"/>
        <circle cx="9" cy="13" r="1.2" fill="#4a7a9a" opacity="0.6"/>
        <path d="M9 18 Q14 16 19 18" stroke="#4a7a9a" stroke-width="1.2" fill="none" stroke-linecap="round"/>
        <circle cx="10" cy="10" r="1" fill="#7aafd4" opacity="0.5"/>
        <circle cx="20" cy="8" r="0.8" fill="#7aafd4" opacity="0.4"/>
      </svg>`,
  },
  {
    id: 'overstimulated',
    name: 'Overstimulated',
    color: '#C9B8E8',
    borderColor: '#aa98d8',
    bgColor: '#EDE8F8',
    textColor: '#3a2a6a',
    icon: (size = 28) => `
      <svg width="${size}" height="${size}" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M17 4 L10 15 L15 15 L11 25 L21 12 L16 12Z" fill="#C9B8E8" opacity="0.9"/>
        <circle cx="6" cy="8" r="2" fill="#aa98d8" opacity="0.35"/>
        <circle cx="22" cy="20" r="1.5" fill="#aa98d8" opacity="0.3"/>
        <circle cx="20" cy="5" r="1" fill="#aa98d8" opacity="0.4"/>
        <circle cx="5" cy="20" r="1.2" fill="#aa98d8" opacity="0.25"/>
      </svg>`,
  },
  {
    id: 'overwhelmed',
    name: 'Overwhelmed',
    color: '#E8B4B8',
    borderColor: '#d494a0',
    bgColor: '#F8E8EA',
    textColor: '#6a2a38',
    icon: (size = 28) => `
      <svg width="${size}" height="${size}" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M4 18 Q7 12 10 18 Q13 24 16 18 Q19 12 22 18 Q25 24 28 18" stroke="#d494a0" stroke-width="1.8" fill="none" stroke-linecap="round"/>
        <path d="M4 12 Q7 6 10 12 Q13 18 16 12 Q19 6 22 12 Q25 18 28 12" stroke="#E8B4B8" stroke-width="1.8" fill="none" stroke-linecap="round" opacity="0.5"/>
        <circle cx="14" cy="9" r="3.5" fill="#E8B4B8" opacity="0.7"/>
      </svg>`,
  },
  {
    id: 'rage',
    name: 'Rage',
    color: '#F4A896',
    borderColor: '#e07860',
    bgColor: '#FAE8E4',
    textColor: '#6a2010',
    icon: (size = 28) => `
      <svg width="${size}" height="${size}" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M14 3 C14 3 20 9 18 15 C21 12 21 7 19.5 4.5 C24 8 25 15 22 21 C20 25 17 27 14 27 C11 27 8 25 6 21 C3 15 4 8 8.5 4.5 C7 7 7 12 10 15 C8 9 14 3 14 3Z" fill="#F4A896" opacity="0.9"/>
        <path d="M14 13 C14 13 17 17 16 20 C17.5 18.5 18 16 17 14" stroke="white" stroke-width="0.8" fill="none" stroke-linecap="round" opacity="0.4"/>
      </svg>`,
  },
  {
    id: 'angry',
    name: 'Angry',
    color: '#F4C896',
    borderColor: '#e0a860',
    bgColor: '#FAF0E0',
    textColor: '#6a3a10',
    icon: (size = 28) => `
      <svg width="${size}" height="${size}" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M6 10 Q8 5 14 5 Q20 5 22 10 Q26 11 25 16 Q24 20 20 20 L8 20 Q4 20 3 16 Q2 11 6 10Z" fill="#F4C896" opacity="0.85"/>
        <path d="M11 20 L9 25 L13 22 L12 27" stroke="#e0a860" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
        <line x1="8" y1="13" x2="11" y2="13" stroke="#c4843a" stroke-width="1.2" stroke-linecap="round"/>
        <line x1="17" y1="13" x2="20" y2="13" stroke="#c4843a" stroke-width="1.2" stroke-linecap="round"/>
      </svg>`,
  },
];

export const getEmotionById = (id) => EMOTIONS.find((e) => e.id === id) || null;
