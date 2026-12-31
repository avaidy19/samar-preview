export type Division = {
  category: string;
  title: string;
  description: string;
  image: string;
  linkLabel: string;
  destination: string;
  variant: 'microscopy' | 'coating';
};

export const divisions: Division[] = [
  {
    category: 'SEE MORE', title: 'Microscopy',
    description: 'Explore optical and electron\nmicroscopy, in-situ analysis and\nsample preparation.',
    image: `${import.meta.env.BASE_URL}images/microscopy-texture.jpg`, linkLabel: 'Explore microscopy',
    destination: '/microscopy', variant: 'microscopy',
  },
  {
    category: 'BUILD WITH PRECISION', title: 'Thin film Coating &\nCharacterization',
    description: 'Discover atomic layer deposition,\nsputter coating and precursor\nsolutions.',
    image: `${import.meta.env.BASE_URL}images/coating-texture.jpg`, linkLabel: 'Explore coating',
    destination: '/thin-film-coating', variant: 'coating',
  },
];
