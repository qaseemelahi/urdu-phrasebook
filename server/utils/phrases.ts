export const SITUATIONS = ['Greetings', 'Everyday', 'Food', 'Shopping', 'Getting around', 'Help'] as const

export type Situation = typeof SITUATIONS[number]

export interface Phrase {
  english: string
  urdu: string
  roman: string
  situation: Situation
  note?: string
}

export const PHRASES: Phrase[] = [
  { situation: 'Greetings', english: 'Hello', urdu: 'السلام علیکم', roman: 'Assalam o alaikum', note: 'The reply is Walaikum assalam.' },
  { situation: 'Greetings', english: 'How are you?', urdu: 'آپ کیسے ہیں؟', roman: 'Aap kaise hain?', note: 'To a woman: Aap kaisi hain?' },
  { situation: 'Greetings', english: 'I am fine, thank you', urdu: 'میں ٹھیک ہوں، شکریہ', roman: 'Main theek hoon, shukriya' },
  { situation: 'Greetings', english: 'Nice to meet you', urdu: 'آپ سے مل کر خوشی ہوئی', roman: 'Aap se mil kar khushi hui' },
  { situation: 'Greetings', english: 'Goodbye', urdu: 'خدا حافظ', roman: 'Khuda hafiz' },
  { situation: 'Everyday', english: 'Thank you', urdu: 'شکریہ', roman: 'Shukriya' },
  { situation: 'Everyday', english: 'Sorry, excuse me', urdu: 'معاف کیجیے', roman: 'Maaf kijiye' },
  { situation: 'Everyday', english: 'Yes', urdu: 'جی ہاں', roman: 'Ji haan' },
  { situation: 'Everyday', english: 'No', urdu: 'جی نہیں', roman: 'Ji nahin' },
  { situation: 'Everyday', english: 'I did not understand', urdu: 'مجھے سمجھ نہیں آئی', roman: 'Mujhe samajh nahin aayi' },
  { situation: 'Food', english: 'Water, please', urdu: 'پانی دے دیجیے', roman: 'Paani de dijiye' },
  { situation: 'Food', english: 'Less spicy, please', urdu: 'مرچ کم رکھیے گا', roman: 'Mirch kam rakhiye ga' },
  { situation: 'Food', english: 'The food is delicious', urdu: 'کھانا بہت مزیدار ہے', roman: 'Khana bohat mazedar hai' },
  { situation: 'Food', english: 'The bill, please', urdu: 'بل لے آئیے', roman: 'Bill le aaiye' },
  { situation: 'Shopping', english: 'How much is this?', urdu: 'یہ کتنے کا ہے؟', roman: 'Yeh kitne ka hai?' },
  { situation: 'Shopping', english: 'This is too expensive', urdu: 'یہ بہت مہنگا ہے', roman: 'Yeh bohat mehnga hai' },
  { situation: 'Shopping', english: 'Please lower the price a little', urdu: 'کچھ کم کر دیں', roman: 'Kuch kam kar dein' },
  { situation: 'Getting around', english: 'Where is the bus station?', urdu: 'بس اڈا کہاں ہے؟', roman: 'Bus adda kahan hai?' },
  { situation: 'Getting around', english: 'Stop here, please', urdu: 'یہاں روک دیجیے', roman: 'Yahan rok dijiye' },
  { situation: 'Getting around', english: 'I am lost', urdu: 'میں راستہ بھول گیا ہوں', roman: 'Main rasta bhool gaya hoon', note: 'A woman says: Main rasta bhool gayi hoon.' },
  { situation: 'Help', english: 'Please help me', urdu: 'میری مدد کیجیے', roman: 'Meri madad kijiye' },
  { situation: 'Help', english: 'I need a doctor', urdu: 'مجھے ڈاکٹر کی ضرورت ہے', roman: 'Mujhe doctor ki zaroorat hai' },
]

const FILLER = new Set(['a', 'an', 'the', 'is', 'are', 'am', 'i', 'to', 'in', 'of', 'it', 'you', 'please', 'how', 'do', 'say', 'urdu'])

function words(text: string): string[] {
  return text.toLowerCase().match(/[\p{L}\p{M}]+/gu) ?? []
}

export function searchPhrases({ query = '', situation }: { query?: string, situation?: Situation } = {}): Phrase[] {
  const inSituation = PHRASES.filter(phrase => !situation || phrase.situation === situation)
  const asked = words(query)
  if (asked.length === 0) {
    return inSituation
  }
  // "How are you" is all filler words, so a query with nothing else keeps them.
  const meaningful = asked.filter(word => !FILLER.has(word))
  const terms = new Set(meaningful.length > 0 ? meaningful : asked)
  return inSituation
    .map((phrase) => {
      const own = new Set(words(`${phrase.english} ${phrase.roman} ${phrase.urdu}`))
      return { phrase, hits: [...terms].filter(term => own.has(term)).length }
    })
    .filter(({ hits }) => hits > 0)
    .sort((a, b) => b.hits - a.hits || a.phrase.english.length - b.phrase.english.length)
    .map(({ phrase }) => phrase)
}
