export const AFFIRMATIONS = [
  "You are doing better than you think you are. Every small step counts.",
  "Your feelings are valid. You are allowed to take up space.",
  "Rest is not laziness. You deserve to breathe and simply be.",
  "You have survived every hard day so far. That is everything.",
  "Growth is quiet. You are blooming, even when you cannot see it.",
  "It is okay to not have it all figured out right now.",
  "You are loved more deeply than you know.",
  "One breath at a time. You are enough, exactly as you are.",
  "Softness is strength. Let yourself be gentle today.",
  "You are not behind. You are exactly where you need to be.",
  "Every breath you take is a new beginning.",
  "You deserve the same compassion you give to others.",
  "Your presence in this world matters more than you know.",
  "Be patient with yourself. Growth takes time.",
  "You are capable of more than you can imagine right now.",
];

export const getRandomAffirmation = () =>
  AFFIRMATIONS[Math.floor(Math.random() * AFFIRMATIONS.length)];

export const getNextAffirmation = (currentIndex) =>
  AFFIRMATIONS[(currentIndex + 1) % AFFIRMATIONS.length];
