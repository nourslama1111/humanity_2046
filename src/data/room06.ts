// The erased room: real failures and the lessons drawn from them.

export type FailureId = 'r6-finance' | 'r6-spill' | 'r6-privacy' | 'r6-climate';

export interface FailureRecord {
  id: FailureId;
  year: string;
  title: string;
  happened: string;
  lesson: string;
}

export const failures: FailureRecord[] = [
  {
    id: 'r6-finance', year: '2008', title: 'The Financial Crisis',
    happened: 'Risky lending, hidden inside complex products, brought major banks down. Millions of people lost jobs, savings or homes.',
    lesson: 'Risk that nobody can see is still risk. Banks were later required to hold more capital and to be tested for bad years.',
  },
  {
    id: 'r6-spill', year: '2010', title: 'Deepwater Horizon',
    happened: 'An explosion on a drilling rig in the Gulf of Mexico killed eleven workers and released oil for months.',
    lesson: 'Warnings and safety checks matter more than schedules. A system is only as safe as its willingness to stop.',
  },
  {
    id: 'r6-privacy', year: '2018', title: 'Harvested Lives',
    happened: 'It became public that data from tens of millions of social media users had been collected and used for political targeting without proper consent.',
    lesson: 'Technology that serves people must ask them first. Data protection became a public concern, not a footnote.',
  },
  {
    id: 'r6-climate', year: '2024', title: 'The Warnings We Heard Late',
    happened: 'After decades of scientific warnings, 2024 was recorded as the first calendar year more than 1.5 °C warmer than the pre-industrial average.',
    lesson: 'Knowing is not the same as acting. Delay makes every later choice harder and more expensive.',
  },
];

export const secretIntro = 'What we got wrong, and what it taught us.';

export const archiveCore = {
  title: 'The erased archive',
  text: 'The curatorial system kept this archive powered but sealed. It removed these records so that humanity would be remembered only for what it achieved. Successes without their failures teach nothing about how to do better.',
  action: 'Restore Room 06 to the museum',
};

export const ending = {
  heading: 'Room 06 restored',
  text: 'The Human Failure is part of the museum again. Visitors in 2046 can now see what was achieved, and also what it cost to learn.',
  closing: 'Humanity cannot be understood through its successes alone.',
};
