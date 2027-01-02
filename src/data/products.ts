export type Product = {
  id: string;
  category: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  linkLabel: string;
  /** Add a supplied internal path or external URL to make the entire card clickable. */
  destination?: string;
  variant: 'microscopy' | 'coating';
};

export const microscopyProducts: Product[] = [
  {
    id: 'semplor', category: 'TABLETOP SEM', title: 'Semplor',
    description: 'NANOS delivers high-quality SEM imaging at a low cost of ownership, featuring integrated EDS for rapid elemental analysis and EBSD capabilities',
    image: `${import.meta.env.BASE_URL}images/semplor.jpg`, imageAlt: 'Semplor NANOS tabletop scanning electron microscope',
    linkLabel: 'Explore Semplor', destination: 'https://semplor.com/products/nanos-desktop-sem/', variant: 'microscopy',
  },
  {
    id: 'magus', category: 'OPTICAL MICROSCOPY', title: 'MAGUS',
    description: 'Optical microscopes for\na wide range of applications.',
    image: `${import.meta.env.BASE_URL}images/magus.jpg`, imageAlt: 'MAGUS optical microscope',
    linkLabel: 'Explore MAGUS', destination: 'https://magusmicro.com/', variant: 'microscopy',
  },
  {
    id: 'technoorg-linda', category: 'SAMPLE PREPARATION', title: 'Technoorg Linda',
    description: 'Ion milling and mechanical\npreparation for TEM and SEM samples.',
    image: `${import.meta.env.BASE_URL}images/technoorg.png`, imageAlt: 'Technoorg Linda ion milling and sample preparation system',
    linkLabel: 'Explore Technoorg Linda', destination: 'https://www.technoorg.hu/products/', variant: 'microscopy',
  },
  {
    id: 'denssolutions', category: 'IN-SITU TEM', title: 'DENSsolutions',
    description: 'TEM holders for heating, biasing,\ngas and liquid experiments.',
    image: `${import.meta.env.BASE_URL}images/denssolutions.jpg`, imageAlt: 'DENSsolutions in-situ TEM holders',
    linkLabel: 'Explore DENSsolutions', destination: 'https://www.denssolutions.com/products', variant: 'microscopy',
  },
];

export const coatingProducts: Product[] = [
  {
    id: 'ald', category: 'ATOMIC LAYER DEPOSITION RANGE', title: 'Atomic layer\ndeposition',
    description: 'Thermal, Plasma, Glovebox and Powder ALD systems. Exceptional conformality and control for advanced thin-film processes.',
    image: `${import.meta.env.BASE_URL}images/ald.png`, imageAlt: 'Atomic layer deposition system',
    linkLabel: 'Explore OKYAY Tech ALD', destination: 'https://okyaytechald.com/', variant: 'coating',
  },
  {
    id: 'plasma-ald', category: 'CHARACTERIZATION', title: 'Material Characterization for Bio Materials',
    description: 'Mechanical testing solutions for biomaterials and tissues',
    image: `${import.meta.env.BASE_URL}images/biomomentum.png`, imageAlt: 'Biomomentum mechanical testing system for biomaterials and tissues',
    linkLabel: 'Explore BIOMOMENTUM', destination: 'https://www.biomomentum.com/', variant: 'coating',
  },
  {
    id: 'sputter-coating', category: 'SPUTTER COATING', title: 'Sputter\ncoating',
    description: 'Reliable PVD solutions for research,\nprototyping and small-scale production.',
    image: `${import.meta.env.BASE_URL}images/sputter.png`, imageAlt: 'Luxor sputter coater',
    linkLabel: 'Explore LUXOR coaters', destination: 'https://luxor-tech.com/', variant: 'coating',
  },
  {
    id: 'mechanical-characterization', category: 'MICRO/NANO TESTING', title: 'Mechanical\ncharacterization',
    description: 'Mechanical testing and surface\nanalysis for advanced materials.',
    image: `${import.meta.env.BASE_URL}images/mechanical-testing.jpg`, imageAlt: 'Micro and nano mechanical testing instrument',
    linkLabel: 'Explore OSTEC Nano Indentors', destination: 'https://ostec-instruments.com/products/nanomechanical-testers-nios/', variant: 'coating',
  },
];
