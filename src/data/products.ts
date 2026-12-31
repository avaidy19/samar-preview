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
    description: 'NANOS electron microscopy\nwith EDX analysis.',
    image: `${import.meta.env.BASE_URL}images/semplor.jpg`, imageAlt: 'Semplor NANOS tabletop scanning electron microscope',
    linkLabel: 'Explore Semplor', destination: 'https://semplor.com/products/nanos-desktop-sem/', variant: 'microscopy',
  },
  {
    id: 'magus', category: 'OPTICAL MICROSCOPY', title: 'MAGUS',
    description: 'Optical microscopes for\na wide range of applications.',
    image: `${import.meta.env.BASE_URL}images/magus.jpg`, imageAlt: 'MAGUS optical microscope',
    linkLabel: 'Explore MAGUS', destination: undefined, variant: 'microscopy',
  },
  {
    id: 'technorg-linda', category: 'SAMPLE PREPARATION', title: 'Technorg Linda',
    description: 'Ion milling and mechanical\npreparation for TEM and SEM.',
    image: `${import.meta.env.BASE_URL}images/technorg-linda.jpg`, imageAlt: 'Technorg Linda ion milling and sample preparation system',
    linkLabel: 'Explore Technorg Linda', destination: 'https://www.technoorg.hu/products/', variant: 'microscopy',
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
    id: 'ald', category: 'ATOMIC LAYER DEPOSITION', title: 'Atomic layer\ndeposition',
    description: 'Exceptional conformality and control\nfor advanced thin-film processes.',
    image: `${import.meta.env.BASE_URL}images/ald.png`, imageAlt: 'Atomic layer deposition system',
    linkLabel: 'Explore ALD', destination: 'https://okyaytechald.com/', variant: 'coating',
  },
  {
    id: 'sputter-coating', category: 'SPUTTER COATING', title: 'Sputter\ncoating',
    description: 'Reliable PVD solutions for research,\nprototyping and small-scale production.',
    image: `${import.meta.env.BASE_URL}images/sputter.png`, imageAlt: 'Luxor sputter coater',
    linkLabel: 'Explore sputter coating', destination: undefined, variant: 'coating',
  },
  {
    id: 'plasma-ald', category: 'PLASMA-ENHANCED ALD', title: 'Plasma-enhanced\nALD',
    description: 'High-density plasma sources for\nuniform, efficient deposition.',
    image: `${import.meta.env.BASE_URL}images/plasma-ald.jpg`, imageAlt: 'Plasma-enhanced atomic layer deposition system',
    linkLabel: 'Explore plasma ALD', destination: undefined, variant: 'coating',
  },
  {
    id: 'mechanical-characterisation', category: 'MICRO/NANO TESTING', title: 'Mechanical\ncharacterisation',
    description: 'Mechanical testing and surface\nanalysis for advanced materials.',
    image: `${import.meta.env.BASE_URL}images/mechanical-testing.jpg`, imageAlt: 'Micro and nano mechanical testing instrument',
    linkLabel: 'Explore material testing', destination: undefined, variant: 'coating',
  },
];
