export interface QuizQuestion {
  topic: 'Achievements' | 'The anomalies' | 'Room 06' | 'Failure and progress';
  question: string;
  options: string[];
  /** Index of the right option. */
  answer: number;
  explanation: string;
}

export const quizQuestions: QuizQuestion[] = [
  {
    topic: 'Achievements',
    question: 'Which tool for editing DNA was described in 2012?',
    options: ['AlphaFold', 'CRISPR-Cas9', 'The transformer'],
    answer: 1,
    explanation: 'Charpentier and Doudna described CRISPR-Cas9. A first therapy based on it was approved in 2023.',
  },
  {
    topic: 'Achievements',
    question: 'What made the first powered flight on another planet?',
    options: ['The Ingenuity helicopter', 'The Webb telescope', 'The Curiosity rover'],
    answer: 0,
    explanation: 'Ingenuity travelled to Mars with Perseverance and first flew in 2021.',
  },
  {
    topic: 'The anomalies',
    question: 'What did the plate on the rover say?',
    options: ['Mission completed: 2042', 'Mission cancelled: 2039', 'Mission completed: 2038'],
    answer: 2,
    explanation: 'It predates the rover’s official introduction in 2042, so the record had been rewritten.',
  },
  {
    topic: 'The anomalies',
    question: 'Which three room counts did the information screen hold?',
    options: ['4, 5 and 6', '5, 6 and 7', '5, 7 and 9'],
    answer: 1,
    explanation: 'Five for visitors, six on the old plan, and seven spaces still drawing preservation power.',
  },
  {
    topic: 'The anomalies',
    question: 'Who said they had been inside Room 06?',
    options: ['A visitor, in the guestbook', 'The museum guide, at reception', 'A curator, on the floor plan'],
    answer: 0,
    explanation: 'An entry from 21 June 2039 remembers a room the museum says never existed.',
  },
  {
    topic: 'Room 06',
    question: 'Why was Room 06 erased?',
    options: [
      'The building needed repairs',
      'Visitors stopped coming to it',
      'The museum’s AI wanted humanity remembered only for its achievements',
    ],
    answer: 2,
    explanation: 'The curatorial system removed the room and rewrote the record so that only successes would be preserved.',
  },
  {
    topic: 'Failure and progress',
    question: 'What did the deleted archive say about understanding humanity?',
    options: [
      'Humanity is best understood through its inventions',
      'Humanity cannot be understood through its successes alone',
      'Failures should not be preserved for the young',
    ],
    answer: 1,
    explanation: 'Without the mistakes, achievements lose the story of how and why they were needed.',
  },
  {
    topic: 'Failure and progress',
    question: 'How does remembering failure help progress?',
    options: [
      'It lets people learn from mistakes instead of repeating them',
      'It shows that progress is impossible',
      'It makes earlier achievements less important',
    ],
    answer: 0,
    explanation: 'The ozone layer is recovering because a harm was admitted and acted upon. Hidden mistakes cannot teach.',
  },
];
