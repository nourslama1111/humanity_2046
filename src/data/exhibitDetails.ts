import type { ExhibitId } from '../types/museum';

export interface ExhibitDetails {
  /** Documented history up to the mid-2020s. */
  history: string;
  /** What the 2046 museum records afterwards. This part is fiction. */
  record2046: string;
  /** Why the museum counts it among humanity's achievements. */
  significance: string;
}

export const exhibitDetails: Record<ExhibitId, ExhibitDetails> = {
  'prosthetic-arm': {
    history:
      'Myoelectric hands are driven by the electrical signals of the muscles that remain after amputation. A surgical technique, targeted muscle reinnervation, redirects arm nerves so those signals become richer. In 2014 the US regulator cleared the DEKA arm, which allows several joints to be controlled at once, and laboratory trials began restoring a sense of touch through nerve electrodes.',
    record2046:
      'From 2038, arms of this generation combined nerve-level control with pressure and temperature sensing in the fingertips. The arm adapts to its wearer over weeks, so the wearer no longer has to adapt to it.',
    significance:
      'A hand is how people work, cook, greet and hold their children. Giving back both movement and feeling restores independence, not only function.',
  },
  'medical-ai': {
    history:
      'In 2018 the US regulator authorised an AI system that could detect diabetic eye disease without a specialist reading the image. In 2020 AlphaFold predicted protein structures with accuracy close to laboratory methods, and its database later passed 200 million structures. Work on it was recognised in the 2024 Nobel Prize in Chemistry.',
    record2046:
      'By the 2030s, screening assistants were available in most clinics, including remote ones. The museum records one rule that stayed in force: a person, not the system, signs every diagnosis.',
    significance:
      'Finding illness earlier saves lives, and software can carry expert-level screening to places that have very few specialists.',
  },
  'personalized-medicine': {
    history:
      'A first draft of the human genome appeared in 2001 and a gapless sequence followed in 2022, while the cost of sequencing fell dramatically. In 2012 Emmanuelle Charpentier and Jennifer Doudna described CRISPR-Cas9 as a programmable gene-editing tool. The first CRISPR-based therapy, for sickle cell disease, was approved in 2023.',
    record2046:
      'Reading a patient’s genome became an ordinary step before prescribing. Doses and drugs are chosen for the person, which has sharply reduced harmful reactions.',
    significance:
      'It moves medicine from what works on average to what works for you, and offers repair for some conditions that could once only be managed.',
  },
  'advanced-treatments': {
    history:
      'In 2017 the first CAR-T therapy was approved, using a patient’s own immune cells, engineered to attack a blood cancer. In December 2020 the first mRNA vaccines against COVID-19 were authorised, built on research that earned Katalin Karikó and Drew Weissman a Nobel Prize in 2023.',
    record2046:
      'Programmable mRNA and cell therapies were extended to many cancers and rare diseases during the 2030s, with treatments for some designed in weeks.',
    significance:
      'Teaching the body to make its own defence is a flexible new kind of medicine that can respond quickly to new threats.',
  },

  'ai-assistant': {
    history:
      'Voice assistants reached smartphones in the early 2010s. In 2017 researchers introduced the transformer, the design behind modern language models. Conversational assistants built on it reached the general public from late 2022 and were used by hundreds of millions of people within about two years.',
    record2046:
      'Assistants now act over long tasks: arranging care, translating meetings and guiding visitors. The assistant of this museum maintains the archive and chooses what each visitor is shown first.',
    significance:
      'For the first time, people could ask a machine for help in their own words, in many languages, without learning how to program it.',
  },
  robotics: {
    history:
      'Collaborative robots designed to work next to people, without safety cages, spread through the 2010s. The DARPA Robotics Challenge, which ran until 2015, pushed robots to walk, open doors and operate tools in disaster scenarios. By 2023 more than four million industrial robots were working in factories.',
    record2046:
      'Care and rescue robots became common in the 2030s. They lift patients, search collapsed buildings and take over the most dangerous shifts.',
    significance:
      'Machines can take on work that injures or endangers people, leaving more human time for judgement and care.',
  },
  communication: {
    history:
      'Modern touchscreen smartphones appeared in 2007 and mobile broadband spread quickly after, with 5G networks arriving from 2019. By 2023 an estimated 5.4 billion people, about two thirds of humanity, were using the internet.',
    record2046:
      'Satellite and community networks brought nearly everyone online. Live speech translation became a standard part of a call.',
    significance:
      'Staying in touch, finding information and being heard no longer depend as much on where you were born.',
  },
  'online-education': {
    history:
      'Khan Academy became a non-profit offering free lessons in 2008. Coursera and edX launched in 2012, a year nicknamed the year of the massive open online course. When schools closed in 2020, affecting about 1.6 billion learners, distance learning became a necessity and exposed who had no connection.',
    record2046:
      'Blended learning is the norm: local teachers supported by shared lessons and patient AI tutors that work offline when they must.',
    significance:
      'A good explanation, once recorded or shared, can reach millions of learners at very little extra cost.',
  },

  'mars-rover': {
    history:
      'Curiosity landed in 2012 and found that Gale Crater once held a lake with conditions that could have supported microbes. Perseverance landed in 2021 to collect rock samples, produced oxygen from the Martian air in an experiment, and carried Ingenuity, which made the first powered flight on another planet and flew 72 times.',
    record2046:
      'Rover fleets mapped water ice and prepared landing sites. The first human crew worked on Mars in 2041. The Ares survey rover displayed here was introduced in 2042.',
    significance:
      'Robots explored a world where no person had stood, and taught us how people might one day live and look for past life there.',
  },
  telescopes: {
    history:
      'Hubble, in orbit since 1990, was upgraded for the last time in 2009. The James Webb Space Telescope launched on 25 December 2021. Its 6.5 metre mirror of 18 gold-coated segments works about 1.5 million kilometres from Earth, and its first images were released in July 2022.',
    record2046:
      'A new generation of observatories took the first detailed spectra of small, rocky worlds orbiting stars like the Sun.',
    significance:
      'Telescopes let us see the early universe and test our ideas about where galaxies, stars and planets come from.',
  },
  exoplanets: {
    history:
      'The first planet around a Sun-like star was found in 1995, earning Michel Mayor and Didier Queloz a Nobel Prize in 2019. Kepler, launched in 2009, found more than 2,600 confirmed planets. In 2017 astronomers announced seven Earth-sized worlds around the star TRAPPIST-1, and the confirmed total passed 5,000 in 2022.',
    record2046:
      'Several nearby planets are now studied as places with water and air. None has yet been shown to hold life.',
    significance:
      'We learned that planets are ordinary, which changes how we think about our own home and about being alone.',
  },
  cooperation: {
    history:
      'The International Space Station has been continuously crewed since November 2000, run by partners from the United States, Russia, Europe, Japan and Canada. In 2019 radio observatories across the world combined as the Event Horizon Telescope to produce the first image of a black hole’s shadow.',
    record2046:
      'Lunar and Martian bases were organised as shared research stations, with samples and data open to all participating countries.',
    significance:
      'Some questions are too large for one country. Working on them together builds habits of trust that outlast the mission.',
  },

  ecosystem: {
    history:
      'The Great Green Wall, launched by African nations in 2007, set out to restore land across the Sahel. The UN Decade on Ecosystem Restoration began in 2021, and in 2022 countries agreed a global biodiversity framework aiming to protect 30 per cent of land and sea by 2030.',
    record2046:
      'Community-led restoration returned forests, wetlands and coral gardens in many regions, and several species were removed from the endangered lists.',
    significance:
      'Healthy ecosystems give us water, food and a stable climate. Restoring them shows that damage need not be the end of the story.',
  },
  renewables: {
    history:
      'During the 2010s the cost of electricity from large solar farms fell by roughly 90 per cent, and wind and batteries also became much cheaper. By 2023 renewable sources supplied about 30 per cent of the world’s electricity.',
    record2046:
      'Wind, solar, storage and long-distance grids now provide most electricity. Many villages generate their own power for the first time.',
    significance:
      'Affordable clean power cuts the emissions that drive climate change and reaches places that fuel lines never did.',
  },
  agriculture: {
    history:
      'The UN named 2015 the International Year of Soils and, in the same year, set a goal of ending hunger while farming sustainably. Drip irrigation, soil sensors and satellite imagery helped farmers apply water and fertiliser only where needed.',
    record2046:
      'Soil-restoring methods are widespread, drought-tolerant crops protect harvests, and vertical farms supply fresh greens inside cities.',
    significance:
      'Feeding everyone without exhausting land and water is one of the oldest human problems, and one of the most basic to solve.',
  },
  pollution: {
    history:
      'The Montreal Protocol of 1987 put the ozone layer on a path to recovery. The Minamata Convention on mercury came into force in 2017. In the 2015 Paris Agreement, countries committed to holding warming well below 2 °C and to pursue 1.5 °C.',
    record2046:
      'Electric transport, cleaner industry and clean cooking made the air in large cities measurably healthier.',
    significance:
      'Cleaner air and water prevent disease and early death, and show that international rules can change what industries do.',
  },

  'digital-library': {
    history:
      'The World Digital Library, backed by the Library of Congress and UNESCO, opened in 2009. The Marrakesh Treaty, adopted in 2013, lets accessible copies of books be made and shared across borders for people who are blind or have other print disabilities.',
    record2046:
      'This library joins public collections from around the world. Each work can be read, heard, signed or felt on a braille display.',
    significance:
      'Knowledge that everyone can open is a shared inheritance. It lets each generation start further ahead.',
  },
  education: {
    history:
      'In 2014 Malala Yousafzai received the Nobel Peace Prize for defending children’s right to learn. In 2015 the UN made inclusive, quality education Sustainable Development Goal 4. In 2023 about 250 million children and young people were still out of school.',
    record2046:
      'Connected village schools, trained teachers and school meals brought enrolment to its highest level in history.',
    significance:
      'Education improves health, income and the ability to take part in public life, for one person and then for a whole community.',
  },
  equality: {
    history:
      'UN Women was established in 2010. Gender equality became Sustainable Development Goal 5 in 2015. Over these years more countries removed discriminatory laws, though large gaps in pay, safety and representation remained.',
    record2046:
      'Equal rights in inheritance, work and public office are written into law far more widely than in 2006. The museum describes the work as continuing.',
    significance:
      'A society that lets everyone take part draws on all of its talent, and fairness is a goal in its own right.',
  },
  solidarity: {
    history:
      'After the 2010 earthquake in Haiti, volunteers around the world mapped streets and reports to guide rescuers. During the pandemic, the COVAX partnership delivered close to two billion vaccine doses, mostly to lower-income countries, while also showing how unequal access still was.',
    record2046:
      'Shared early-warning systems and standing relief funds now send help within hours of a flood, quake or outbreak.',
    significance:
      'Helping strangers across borders is a choice. Organising that choice makes it fast enough to save lives.',
  },
  accessibility: {
    history:
      'The Convention on the Rights of Persons with Disabilities was adopted in December 2006. The Web Content Accessibility Guidelines were updated in 2008, 2018 and 2023, and screen readers, captions and voice control became built-in features of everyday phones.',
    record2046:
      'Public services must be usable by sight, hearing or touch before they can launch. Automatic captions and sign translation are standard.',
    significance:
      'When the digital world is built for everyone, disabled people can study, work and speak for themselves on equal terms.',
  },
};
