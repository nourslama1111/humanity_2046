// Entries up to 2025 are documented history. Everything from 2026 on is the fiction of
// this game's 2046 and is labelled as such on screen.

export interface TimelinePeriod {
  from: number;
  to: number;
}

export const periods: TimelinePeriod[] = [
  { from: 2006, to: 2015 },
  { from: 2016, to: 2025 },
  { from: 2026, to: 2035 },
  { from: 2036, to: 2046 },
];

export const FIRST_PROJECTED_YEAR = 2026;

export interface TimelineEvent {
  year: number;
  title: string;
  detail: string;
}

export const timelineEvents: TimelineEvent[] = [
  { year: 2006, title: 'Rights of persons with disabilities', detail: 'The United Nations adopted the Convention on the Rights of Persons with Disabilities.' },
  { year: 2007, title: 'The touchscreen smartphone', detail: 'A new generation of smartphones put the internet in people’s pockets.' },
  { year: 2007, title: 'The Great Green Wall', detail: 'African nations launched an initiative to restore land across the Sahel.' },
  { year: 2008, title: 'Free lessons online', detail: 'Khan Academy became a non-profit offering lessons at no cost.' },
  { year: 2009, title: 'Searching for other worlds', detail: 'The Kepler space telescope was launched to look for planets around other stars.' },
  { year: 2009, title: 'A World Digital Library', detail: 'The Library of Congress and UNESCO opened a shared collection to everyone online.' },
  { year: 2012, title: 'CRISPR gene editing', detail: 'Emmanuelle Charpentier and Jennifer Doudna described a programmable way to edit DNA.' },
  { year: 2012, title: 'Curiosity reaches Mars', detail: 'NASA’s Curiosity rover landed in Gale Crater.' },
  { year: 2013, title: 'The Marrakesh Treaty', detail: 'An agreement eased the sharing of books accessible to blind and print-disabled readers.' },
  { year: 2014, title: 'Landing on a comet', detail: 'The Rosetta mission’s Philae probe made the first landing on a comet.' },
  { year: 2015, title: 'Goals for the world', detail: 'The United Nations adopted 17 Sustainable Development Goals.' },
  { year: 2015, title: 'The Paris Agreement', detail: 'Countries agreed to hold global warming well below 2 °C.' },

  { year: 2016, title: 'Gravitational waves', detail: 'The LIGO observatories announced the first direct detection of ripples in space-time.' },
  { year: 2017, title: 'Engineered immune cells', detail: 'The first CAR-T cell therapy against a blood cancer was approved.' },
  { year: 2017, title: 'Seven Earth-sized planets', detail: 'Astronomers announced the TRAPPIST-1 system.' },
  { year: 2019, title: 'A black hole, imaged', detail: 'The Event Horizon Telescope produced the first image of a black hole’s shadow.' },
  { year: 2020, title: 'AlphaFold', detail: 'An AI system predicted protein structures with accuracy close to laboratory methods.' },
  { year: 2020, title: 'mRNA vaccines', detail: 'The first mRNA vaccines against COVID-19 were authorised.' },
  { year: 2021, title: 'Flight on another planet', detail: 'The Ingenuity helicopter, carried by Perseverance, flew on Mars.' },
  { year: 2021, title: 'The Webb telescope', detail: 'The James Webb Space Telescope was launched on 25 December.' },
  { year: 2022, title: 'Five thousand exoplanets', detail: 'The count of confirmed planets beyond the Solar System passed 5,000.' },
  { year: 2022, title: 'A pact for nature', detail: 'Countries agreed to aim at protecting 30 per cent of land and sea by 2030.' },
  { year: 2023, title: 'A CRISPR therapy', detail: 'The first medicine based on CRISPR gene editing was approved.' },
  { year: 2024, title: 'Proteins honoured', detail: 'The Nobel Prize in Chemistry recognised protein design and structure prediction.' },
  { year: 2025, title: 'Protecting the high seas', detail: 'The High Seas Treaty gathered the ratifications needed to enter into force.' },

  { year: 2029, title: 'Conversations without borders', detail: 'Live speech translation becomes a standard part of phone calls.' },
  { year: 2031, title: 'Genomes in the clinic', detail: 'Reading a patient’s genome becomes an ordinary step before prescribing.' },
  { year: 2033, title: 'Robots that care', detail: 'Care and rescue robots enter everyday service.' },
  { year: 2035, title: 'A clean majority', detail: 'Renewable sources supply most of the world’s electricity.' },

  { year: 2036, title: 'Classrooms everywhere', detail: 'Connected village schools carry enrolment to new highs.' },
  { year: 2038, title: 'A hand that feels', detail: 'Intelligent prosthetic arms return a sense of touch to their wearers.' },
  { year: 2041, title: 'People on Mars', detail: 'The first human crew works on the Martian surface.' },
  { year: 2042, title: 'The Ares survey rover', detail: 'The museum records the introduction of the Ares rover.' },
  { year: 2044, title: 'Air you can see through', detail: 'Cleaner transport and industry make large cities measurably healthier.' },
  { year: 2046, title: 'Forty years on display', detail: 'The Museum of Human Achievements presents the period in five rooms.' },
];
