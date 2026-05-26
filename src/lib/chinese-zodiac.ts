// Chinese Zodiac calculations — solar year based

export const ZODIAC_SIGNS = [
  { animal: 'Rat', pinyin: 'Shǔ', years: [2020, 2008, 1996, 1984, 1972, 1960], emoji: '🐀' },
  { animal: 'Ox', pinyin: 'Niú', years: [2021, 2009, 1997, 1985, 1973, 1961], emoji: '🐂' },
  { animal: 'Tiger', pinyin: 'Hǔ', years: [2022, 2010, 1998, 1986, 1974, 1962], emoji: '🐅' },
  { animal: 'Rabbit', pinyin: 'Tù', years: [2023, 2011, 1999, 1987, 1975, 1963], emoji: '🐇' },
  { animal: 'Dragon', pinyin: 'Lóng', years: [2024, 2012, 2000, 1988, 1976, 1964], emoji: '🐉' },
  { animal: 'Snake', pinyin: 'Shé', years: [2025, 2013, 2001, 1989, 1977, 1965], emoji: '🐍' },
  { animal: 'Horse', pinyin: 'Mǎ', years: [2026, 2014, 2002, 1990, 1978, 1966], emoji: '🐎' },
  { animal: 'Goat', pinyin: 'Yáng', years: [2027, 2015, 2003, 1991, 1979, 1967], emoji: '🐐' },
  { animal: 'Monkey', pinyin: 'Hóu', years: [2028, 2016, 2004, 1992, 1980, 1968], emoji: '🐒' },
  { animal: 'Rooster', pinyin: 'Jī', years: [2029, 2017, 2005, 1993, 1981, 1969], emoji: '🐓' },
  { animal: 'Dog', pinyin: 'Gǒu', years: [2030, 2018, 2006, 1994, 1982, 1970], emoji: '🐕' },
  { animal: 'Pig', pinyin: 'Zhū', years: [2031, 2019, 2007, 1995, 1983, 1971], emoji: '🐖' },
]

export function getZodiacSign(year: number) {
  const baseYear = 2020 // Rat year
  const offset = ((year - baseYear) % 12 + 12) % 12
  return ZODIAC_SIGNS[offset]
}

export function getZodiacSignByDate(year: number, month: number, day: number) {
  // Chinese New Year dates (approximate) — before CNY the previous year's sign applies
  const cnyDates: Record<number, { m: number; d: number }> = {
    2020: { m: 1, d: 25 }, 2021: { m: 2, d: 12 }, 2022: { m: 2, d: 1 },
    2023: { m: 1, d: 22 }, 2024: { m: 2, d: 10 }, 2025: { m: 1, d: 29 },
    2026: { m: 2, d: 17 }, 2027: { m: 2, d: 6 }, 2028: { m: 1, d: 26 },
    2029: { m: 2, d: 13 }, 2030: { m: 2, d: 3 }, 2031: { m: 1, d: 23 },
  }

  const cny = cnyDates[year]
  if (!cny) return getZodiacSign(year)

  // Before Chinese New Year → use previous year's sign
  if (month < cny.m || (month === cny.m && day < cny.d)) {
    return getZodiacSign(year - 1)
  }
  return getZodiacSign(year)
}

export const ZODIAC_TRAITS: Record<string, {
  element: string
  personality: string[]
  lucky: { number: number; color: string; flower: string; direction: string }
  bestMatch: string[]
  worstMatch: string[]
  description: string
  career: string
}> = {
  Rat: {
    element: 'Water',
    personality: ['Quick-witted', 'Resourceful', 'Charming', 'Ambitious'],
    lucky: { number: 2, color: 'Blue', flower: 'Lily', direction: 'East' },
    bestMatch: ['Dragon', 'Monkey'],
    worstMatch: ['Horse'],
    description: 'The Rat is the first sign of the Chinese zodiac, symbolizing wit and survival instinct. Those born under this sign are agile in mind and quick to seize opportunities.',
    career: 'Finance, media, writing, and entrepreneurship — anywhere your quick thinking shines.'
  },
  Ox: {
    element: 'Earth',
    personality: ['Diligent', 'Dependable', 'Strong', 'Honest'],
    lucky: { number: 1, color: 'Green', flower: 'Tulip', direction: 'South' },
    bestMatch: ['Snake', 'Rooster'],
    worstMatch: ['Goat'],
    description: 'The Ox represents perseverance and hard work. People born in the Year of the Ox are known for their patience, reliability, and unwavering determination.',
    career: 'Engineering, agriculture, healthcare, and leadership — roles that reward persistence.'
  },
  Tiger: {
    element: 'Wood',
    personality: ['Brave', 'Confident', 'Competitive', 'Generous'],
    lucky: { number: 3, color: 'Orange', flower: 'Rose', direction: 'North' },
    bestMatch: ['Horse', 'Dog'],
    worstMatch: ['Monkey'],
    description: 'The Tiger is the king of the jungle in Chinese culture, embodying courage and authority. Tigers are natural leaders who inspire others with their passion.',
    career: 'Management, entrepreneurship, entertainment, and any role that lets you lead.'
  },
  Rabbit: {
    element: 'Wood',
    personality: ['Gentle', 'Elegant', 'Kind', 'Responsible'],
    lucky: { number: 4, color: 'Pink', flower: 'Jasmine', direction: 'West' },
    bestMatch: ['Goat', 'Pig'],
    worstMatch: ['Rooster'],
    description: 'The Rabbit symbolizes grace and good fortune. Those born under this sign are gentle, diplomatic, and deeply intuitive — the peacemakers of the zodiac.',
    career: 'Arts, diplomacy, education, counseling — roles that benefit from your gentle wisdom.'
  },
  Dragon: {
    element: 'Earth',
    personality: ['Charismatic', 'Confident', 'Innovative', 'Passionate'],
    lucky: { number: 5, color: 'Gold', flower: 'Orchid', direction: 'East' },
    bestMatch: ['Rat', 'Monkey'],
    worstMatch: ['Dog'],
    description: 'The Dragon is the most revered creature in Chinese mythology. Dragons are powerful, confident, and born to lead. They radiate natural authority and ambition.',
    career: 'Politics, entertainment, technology, and any field where you can innovate.'
  },
  Snake: {
    element: 'Fire',
    personality: ['Wise', 'Mysterious', 'Intuitive', 'Elegant'],
    lucky: { number: 6, color: 'Purple', flower: 'Orchid', direction: 'South' },
    bestMatch: ['Ox', 'Rooster'],
    worstMatch: ['Pig'],
    description: 'The Snake represents wisdom and mystery. Snakes are deep thinkers with a magnetic presence — they see what others miss and move with quiet confidence.',
    career: 'Research, philosophy, psychology, finance — professions that reward depth.'
  },
  Horse: {
    element: 'Fire',
    personality: ['Energetic', 'Independent', 'Adventurous', 'Honest'],
    lucky: { number: 7, color: 'Red', flower: 'Sunflower', direction: 'West' },
    bestMatch: ['Tiger', 'Goat'],
    worstMatch: ['Rat'],
    description: 'The Horse symbolizes freedom and adventure. Horses are vibrant, love movement and travel, and have an infectious zest for life.',
    career: 'Sales, travel, performing arts, sports — anywhere your energy inspires others.'
  },
  Goat: {
    element: 'Earth',
    personality: ['Creative', 'Gentle', 'Empathetic', 'Artistic'],
    lucky: { number: 8, color: 'Yellow', flower: 'Carnation', direction: 'North' },
    bestMatch: ['Rabbit', 'Horse'],
    worstMatch: ['Ox'],
    description: 'The Goat (also called Sheep) symbolizes peace and creativity. Goats are gentle souls with a rich inner world and a deep appreciation for beauty.',
    career: 'Art, design, music, writing, counseling — creative fields where your sensitivity is a gift.'
  },
  Monkey: {
    element: 'Metal',
    personality: ['Clever', 'Playful', 'Innovative', 'Witty'],
    lucky: { number: 9, color: 'White', flower: 'Chrysanthemum', direction: 'East' },
    bestMatch: ['Rat', 'Dragon'],
    worstMatch: ['Tiger'],
    description: 'The Monkey is the trickster of the zodiac. Quick-witted and endlessly inventive, Monkeys solve problems with creativity that leaves others in awe.',
    career: 'Technology, invention, marketing, sales — where your mind for strategy shines.'
  },
  Rooster: {
    element: 'Metal',
    personality: ['Observant', 'Confident', 'Hardworking', 'Punctual'],
    lucky: { number: 10, color: 'Gold', flower: 'Morning Glory', direction: 'South' },
    bestMatch: ['Ox', 'Snake'],
    worstMatch: ['Rabbit'],
    description: 'The Rooster symbolizes fidelity and punctuality. Roosters are sharp observers who notice every detail and take pride in presenting their best self.',
    career: 'Journalism, fashion, management, military — fields that reward precision.'
  },
  Dog: {
    element: 'Earth',
    personality: ['Loyal', 'Honest', 'Protective', 'Kind'],
    lucky: { number: 11, color: 'Brown', flower: 'Dog Rose', direction: 'West' },
    bestMatch: ['Tiger', 'Rabbit'],
    worstMatch: ['Dragon'],
    description: 'The Dog is the symbol of loyalty and justice. Dogs are the most trustworthy sign of the zodiac — they stand by their loved ones through anything.',
    career: 'Law, healthcare, social work, security — where your loyalty and integrity matter.'
  },
  Pig: {
    element: 'Water',
    personality: ['Generous', 'Compassionate', 'Diligent', 'Honest'],
    lucky: { number: 12, color: 'Black', flower: 'Hydrangea', direction: 'North' },
    bestMatch: ['Goat', 'Rabbit'],
    worstMatch: ['Snake'],
    description: 'The Pig is the last sign of the zodiac cycle, symbolizing abundance and joy. Pigs are generous, warm-hearted, and enjoy the finer things in life.',
    career: 'Hospitality, entertainment, art, philanthropy — careers where your warmth connects with people.'
  }
}

export function getLoveMatchScore(sign1: string, sign2: string): number {
  const compatibility: Record<string, Record<string, number>> = {
    Rat: { Rat: 60, Ox: 70, Tiger: 45, Rabbit: 55, Dragon: 90, Snake: 75, Horse: 30, Goat: 50, Monkey: 85, Rooster: 65, Dog: 60, Pig: 70 },
    Ox: { Rat: 70, Ox: 50, Tiger: 55, Rabbit: 40, Dragon: 65, Snake: 85, Horse: 50, Goat: 35, Monkey: 60, Rooster: 90, Dog: 55, Pig: 45 },
    Tiger: { Rat: 45, Ox: 55, Tiger: 60, Rabbit: 70, Dragon: 85, Snake: 40, Horse: 90, Goat: 65, Monkey: 35, Rooster: 50, Dog: 80, Pig: 55 },
    Rabbit: { Rat: 55, Ox: 40, Tiger: 70, Rabbit: 50, Dragon: 60, Snake: 65, Horse: 55, Goat: 90, Monkey: 45, Rooster: 30, Dog: 85, Pig: 80 },
    Dragon: { Rat: 90, Ox: 65, Tiger: 85, Rabbit: 60, Dragon: 50, Snake: 70, Horse: 80, Goat: 55, Monkey: 95, Rooster: 75, Dog: 40, Pig: 60 },
    Snake: { Rat: 75, Ox: 85, Tiger: 40, Rabbit: 65, Dragon: 70, Snake: 50, Horse: 60, Goat: 55, Monkey: 80, Rooster: 90, Dog: 45, Pig: 35 },
    Horse: { Rat: 30, Ox: 50, Tiger: 90, Rabbit: 55, Dragon: 80, Snake: 60, Horse: 50, Goat: 85, Monkey: 40, Rooster: 65, Dog: 75, Pig: 70 },
    Goat: { Rat: 50, Ox: 35, Tiger: 65, Rabbit: 90, Dragon: 55, Snake: 55, Horse: 85, Goat: 50, Monkey: 60, Rooster: 40, Dog: 70, Pig: 85 },
    Monkey: { Rat: 85, Ox: 60, Tiger: 35, Rabbit: 45, Dragon: 95, Snake: 80, Horse: 40, Goat: 60, Monkey: 50, Rooster: 55, Dog: 50, Pig: 75 },
    Rooster: { Rat: 65, Ox: 90, Tiger: 50, Rabbit: 30, Dragon: 75, Snake: 90, Horse: 65, Goat: 40, Monkey: 55, Rooster: 50, Dog: 45, Pig: 60 },
    Dog: { Rat: 60, Ox: 55, Tiger: 80, Rabbit: 85, Dragon: 40, Snake: 45, Horse: 75, Goat: 70, Monkey: 50, Rooster: 45, Dog: 50, Pig: 80 },
    Pig: { Rat: 70, Ox: 45, Tiger: 55, Rabbit: 80, Dragon: 60, Snake: 35, Horse: 70, Goat: 85, Monkey: 75, Rooster: 60, Dog: 80, Pig: 50 },
  }
  return compatibility[sign1]?.[sign2] ?? 50
}

export function getDailyFortune(sign: string): {
  overall: string
  love: string
  career: string
  health: string
  luckyNumber: number
} {
  const fortunes = [
    { overall: '🌟 A day of surprises — embrace the unexpected.', love: 'An old connection may re-enter your life.', career: 'Your patience at work is about to pay off.', health: 'Recharge with a quiet evening.', luckyNumber: 7 },
    { overall: '🌊 Your energy flows smoothly today. Make progress.', love: 'Speak from the heart — honesty is your best move.', career: 'A mentor or colleague sees your potential.', health: 'Great day for physical activity.', luckyNumber: 3 },
    { overall: '🔥 Passion drives your actions. Channel it wisely.', love: 'Passion ignites — but keep your feet on the ground.', career: 'Your confidence opens doors. Step through.', health: 'Watch for burnout — pace yourself.', luckyNumber: 9 },
    { overall: '🌱 Growth is in the air. Plant seeds for the future.', love: 'A gentle conversation leads to deeper understanding.', career: 'New ideas flow freely — write them down.', health: 'Your mind needs rest more than your body.', luckyNumber: 5 },
    { overall: '🌙 Trust your intuition today. It sees what your eyes miss.', love: 'Mystery attracts. Let them wonder about you.', career: 'A behind-the-scenes move serves you best.', health: 'Listen to subtle signals from your body.', luckyNumber: 2 },
  ]

  const hash = sign.length + new Date().getDate() + new Date().getMonth()
  return fortunes[hash % fortunes.length]
}
