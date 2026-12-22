// `label` values are the API contract with the backend; do not rename.
export const MOODS = [
  { label: 'Happy', emoji: '😊', bg: '#FFF6CC', border: '#E8C94D', score: 4 },
  { label: 'Calm', emoji: '😌', bg: '#E6EFE2', border: '#A7C4A0', score: 3.5 },
  { label: 'Excited', emoji: '🤩', bg: '#FBE3EC', border: '#E58CAB', score: 5 },
  { label: 'Neutral', emoji: '😐', bg: '#F1EEE6', border: '#B9B4A5', score: 2.5 },
  { label: 'Anxious', emoji: '😰', bg: '#FBEBDF', border: '#EBB48A', score: 1.8 },
  { label: 'Sad', emoji: '😢', bg: '#E3EDF7', border: '#8FB4DA', score: 1 },
  { label: 'Stressed', emoji: '😫', bg: '#F9E2DA', border: '#E29A84', score: 1.5 },
  { label: 'Angry', emoji: '😠', bg: '#F8DEDC', border: '#D4675F', score: 0.8 },
];

export const MOOD_EMOJIS = Object.fromEntries(MOODS.map((m) => [m.label, m.emoji]));
export const MOOD_SCORES = Object.fromEntries(MOODS.map((m) => [m.label, m.score]));
export const DEFAULT_MOOD_SCORE = 2.5;
