import { images } from '@/data/images';

export const products = [
  {
    slug: 'elora',
    name: 'ELESTEPS ELORA',
    descriptor: 'An elegant, architectural lift',
    category: 'ELORA',
    cardTitle: 'ELESTEPS ELORA Home Lift',
    description: 'A refined residential lift that brings smooth, effortless movement to your home.',
    image: images.liftDetail.src,
    imageAlt: 'ELESTEPS ELORA residential lift interior',
    accent: 'from-[#f3eee5] to-[#e9e8df]',
    badge: 'ELORA',
    specifications: {
      capacity: 'Confirm for your brief',
      footprint: 'Measured to the available space',
      travel: 'Project-specific',
      stops: 'Set to the home layout',
      drive: 'Final configuration by design review'
    },
    features: ['Architectural cabin finishes', 'Choice of interior materials', 'Controls placed around your routine', 'Designed for new or existing homes'],
    overview: 'ELESTEPS ELORA combines an elegant cabin design with dependable vertical movement, creating a considered lift solution for modern homes.',
    bestFor: 'Homes that want a refined architectural lift with flexible interior finishes.',
    applications: ['Villas', 'Duplex homes', 'Stair halls'],
    gallery: [images.liftDetail.src, images.hero.src, images.staircaseLift.src]
  },
  {
    slug: 'amora',
    name: 'ELESTEPS AMORA',
    descriptor: 'Comfort, clarity and everyday ease',
    category: 'AMORA',
    cardTitle: 'ELESTEPS AMORA Home Lift',
    description: 'A comfortable residential lift planned around everyday life and simple operation.',
    image: images.staircaseLift.src,
    imageAlt: 'ELESTEPS AMORA residential lift beside a staircase',
    accent: 'from-[#ecefe9] to-[#e8eceb]',
    badge: 'AMORA',
    specifications: {
      capacity: 'Confirm for your brief',
      footprint: 'Measured to the available space',
      travel: 'Project-specific',
      stops: 'Set to the home layout',
      drive: 'Final configuration by design review'
    },
    features: ['Compact planning options', 'Careful integration with existing circulation', 'A considered set of finish choices', 'Suitable for retrofit assessment'],
    overview: 'ELESTEPS AMORA begins with the footprint and routines of the home, providing a comfortable lift solution with an accessible, easy-to-use cabin.',
    bestFor: 'Duplex homes, existing residences and homes with limited installation space.',
    applications: ['Duplex homes', 'Existing residences', 'Compact landings'],
    gallery: [images.staircaseLift.src, images.interiors.foyer.src, images.liftDetail.src]
  }
];

export const modelCategories = ['All', 'ELORA', 'AMORA'];

export const comparisonRows = [
  { label: 'Capacity', values: ['To be confirmed', 'To be confirmed'] },
  { label: 'Space requirement', values: ['Site measured', 'Site measured'] },
  { label: 'Travel', values: ['Project-specific', 'Project-specific'] },
  { label: 'Stops', values: ['Set to home layout', 'Set to home layout'] },
  { label: 'Design options', values: ['Architectural finishes', 'Compact finish options'] },
  { label: 'Drive technology', values: ['Final design review', 'Final design review'] },
  { label: 'Ideal application', values: ['Architectural villas', 'Duplex and retrofit homes'] }
];
