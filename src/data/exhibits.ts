import type { ExhibitDefinition } from '../types/museum';

// Milestones up to the mid-2020s are real. Later ones are the fiction of this 2046 museum.
export const exhibits: ExhibitDefinition[] = [
  // 01 — Science & Health
  {
    id: 'prosthetic-arm', roomId: 'room-01', model: 'centerpiece',
    title: 'The Intelligent Prosthetic Arm', period: '2006 – 2046',
    description: 'Early bionic hands read muscle signals to open and close. By 2038, arms like this one returned a sense of touch and learned each wearer’s way of moving.',
  },
  {
    id: 'medical-ai', roomId: 'room-01', model: 'diagnosis',
    title: 'Medical AI', period: '2020 – 2046',
    description: 'In 2020, AlphaFold predicted protein shapes with remarkable accuracy. By the 2030s, AI assistants helped doctors spot illness early, with people making the final call.',
  },
  {
    id: 'personalized-medicine', roomId: 'room-01', model: 'genome',
    title: 'Personalized Medicine', period: '2012 – 2046',
    description: 'CRISPR gene editing, described in 2012, led to a first approved therapy in 2023. Treatments are now routinely matched to each patient’s own genome.',
  },
  {
    id: 'advanced-treatments', roomId: 'room-01', model: 'cells',
    title: 'Advanced Treatments', period: '2020 – 2046',
    description: 'mRNA vaccines reached millions from late 2020. The same idea of instructing the body’s own cells later opened new ways to fight cancer and rare diseases.',
  },

  // 02 — The Digital Age
  {
    id: 'ai-assistant', roomId: 'room-02', model: 'centerpiece',
    title: 'The Autonomous Assistant', period: '2022 – 2046',
    description: 'Conversational AI reached the general public in 2022. Today an assistant can plan, translate and guide, including here in this museum.',
  },
  {
    id: 'robotics', roomId: 'room-02', model: 'robot',
    title: 'Robotics', period: '2006 – 2046',
    description: 'Robots left fenced factory floors to work beside people. Care, rescue and household robots became ordinary companions during the 2030s.',
  },
  {
    id: 'communication', roomId: 'room-02', model: 'network',
    title: 'Digital Communication', period: '2007 – 2046',
    description: 'Touchscreen smartphones spread from 2007. By 2023 more than five billion people were online. Live translation later removed many language barriers.',
  },
  {
    id: 'online-education', roomId: 'room-02', model: 'learning',
    title: 'Online Education', period: '2012 – 2046',
    description: 'Massive open online courses took off around 2012. Classrooms without walls now let a learner anywhere follow a teacher anywhere.',
  },

  // 03 — Beyond Earth
  {
    id: 'mars-rover', roomId: 'room-03', model: 'centerpiece',
    title: 'The Mars Rovers', period: '2012 – 2046',
    description: 'Curiosity landed in 2012 and Perseverance in 2021, with the first helicopter to fly on another planet. The Ares rover shown here was introduced in 2042.',
  },
  {
    id: 'telescopes', roomId: 'room-03', model: 'telescope',
    title: 'Space Telescopes', period: '2009 – 2046',
    description: 'The James Webb Space Telescope, launched in December 2021, observes in infrared and sees light from some of the earliest galaxies.',
  },
  {
    id: 'exoplanets', roomId: 'room-03', model: 'exoplanets',
    title: 'Exoplanet Discoveries', period: '2009 – 2046',
    description: 'The Kepler telescope, launched in 2009, showed that planets are common. Confirmed worlds beyond our Solar System passed 5,000 in 2022.',
  },
  {
    id: 'cooperation', roomId: 'room-03', model: 'station',
    title: 'Science Without Borders', period: '2006 – 2046',
    description: 'Crews from many nations have lived aboard the International Space Station. That habit of working together shaped the lunar and Martian programmes that followed.',
  },

  // 04 — A Living Planet
  {
    id: 'ecosystem', roomId: 'room-04', model: 'centerpiece',
    title: 'Ecosystem Restoration', period: '2021 – 2046',
    description: 'The UN Decade on Ecosystem Restoration began in 2021. This living installation represents forests and wetlands brought back by local communities.',
  },
  {
    id: 'renewables', roomId: 'room-04', model: 'turbine',
    title: 'Renewable Energy', period: '2010 – 2046',
    description: 'Solar panel prices fell by around 90% during the 2010s. With wind and storage, clean power became the backbone of the world’s grids.',
  },
  {
    id: 'agriculture', roomId: 'room-04', model: 'farm',
    title: 'Sustainable Agriculture', period: '2015 – 2046',
    description: 'Precision irrigation, healthier soils and urban vertical farms learned to grow more food with less land and water.',
  },
  {
    id: 'pollution', roomId: 'room-04', model: 'purifier',
    title: 'Pollution Reduction', period: '2015 – 2046',
    description: 'The Paris Agreement of 2015 set a shared climate goal. Cleaner transport and industry later made city air visibly clearer.',
  },

  // 05 — Humanity Together
  {
    id: 'digital-library', roomId: 'room-05', model: 'centerpiece',
    title: 'The Global Digital Library', period: '2013 – 2046',
    description: 'The 2013 Marrakesh Treaty eased the sharing of accessible books. This library gathers works in every format, open to every reader.',
  },
  {
    id: 'education', roomId: 'room-05', model: 'education',
    title: 'Access to Education', period: '2015 – 2046',
    description: 'In 2015 the world adopted quality education for all as a Sustainable Development Goal. Connected village schools carried it much further.',
  },
  {
    id: 'equality', roomId: 'room-05', model: 'equality',
    title: 'Equality', period: '2015 – 2046',
    description: 'Gender equality became a global development goal in 2015. Laws, schooling and patient activism slowly narrowed long-standing gaps.',
  },
  {
    id: 'solidarity', roomId: 'room-05', model: 'solidarity',
    title: 'International Solidarity', period: '2006 – 2046',
    description: 'Volunteers, public funds and shared data let help travel faster after earthquakes, floods and epidemics.',
  },
  {
    id: 'accessibility', roomId: 'room-05', model: 'braille',
    title: 'Digital Accessibility', period: '2006 – 2046',
    description: 'The UN adopted the Convention on the Rights of Persons with Disabilities in 2006. Captions, screen readers and inclusive design became expected, not optional.',
  },
];
