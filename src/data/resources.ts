export type Resource = {
  title: string;
  description: string;
  destination: string;
  category: string;
  tone: 'blue' | 'peach';
};

export const resources: Resource[] = [
  {
    title: 'DENSSolutions NANOTALKS',
    description: 'Nanotalks connects the global in situ TEM community online, allowing researchers to network and learn the latest techniques directly from leading academic and industry experts.',
    destination: 'https://www.denssolutions.com/nanotalks',
    category: 'TALKS & COMMUNITY', tone: 'blue',
  },
  {
    title: 'Bio Materials Characterization',
    description: 'BIOMOMENTUM tools to explore methods, equipment and knowledge associated with the material you study like tissues, cartilage, bones, hydrogels and so on.',
    destination: 'https://www.biomomentum.com/material/',
    category: 'MATERIALS & METHODS', tone: 'peach',
  },
  {
    title: 'Sample Preparation for Electron Microscopy',
    description: 'A complete suite of tools for preparing SEM, TEM, FIB, LAMELA samples.',
    destination: 'https://www.technoorg.hu/news-and-events/articles/',
    category: 'SAMPLE PREPARATION', tone: 'blue',
  },
  {
    title: 'Atomic Layer Deposition',
    description: 'Resources for ALD, CVD and other coating tools.',
    destination: 'https://okyaytechald.com/blog/',
    category: 'THIN-FILM COATING', tone: 'peach',
  },
  {
    title: 'TABLETOP SEM',
    description: 'Explore our curated collection of technical resources, application notes, and educational content for SEM',
    destination: 'https://semplor.com/resources/',
    category: 'MICROSCOPY', tone: 'blue',
  },
  {
    title: 'OSTEC Applications',
    description: 'More than 30 different measuring techniques covering all types of physical and mechanical property measurements at the submicron and nanometer scale.',
    destination: 'http://ostec-instruments.com/applications/',
    category: 'CHARACTERIZATION', tone: 'peach',
  },
];
