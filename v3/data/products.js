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
    quickSpecs: [
      { label: 'Capacity', value: 'Max 2 persons' },
      { label: 'Floors', value: 'Up to G+3' },
      { label: 'Drive', value: 'Hydraulic' }
    ],
    specifications: {
      'Lift technology': 'Hydraulic',
      'Floor coverage': 'Up to G+3',
      'Passenger capacity': 'Maximum 2 persons',
      'Load capacity': '180 kg*',
      'Operating speed': '0.45 m/s',
      'Minimum dimensions': '3 × 3 ft',
      'Power supply': 'Single-phase',
      'Door operation': 'Manual / Electric',
      'Pit requirement': 'Pitless / 150 mm',
      Overhead: '3,000 mm',
      'Automatic Rescue Device (ARD)': 'Available'
    },
    features: [
      { title: 'Panoramic cylindrical design', icon: 'Sun' },
      { title: 'Full / large-vision glass panels', icon: 'PanelsTopLeft' },
      { title: 'Fibre body and glass construction', icon: 'Layers3' },
      { title: 'Customisable cabin design', icon: 'Sparkles' },
      { title: 'Compact footprint', icon: 'Ruler' }
    ],
    overview: 'ELESTEPS ELORA combines an elegant cabin design with dependable vertical movement, creating a considered lift solution for modern homes.',
    bestFor: 'Homes that want a refined architectural lift with flexible interior finishes.',
    applications: ['Villas', 'Duplex homes', 'Stair halls'],
    gallery: [images.liftDetail.src, images.hero.src, images.staircaseLift.src],
    videos: [
      { src: 'https://res.cloudinary.com/u6essrxt/video/upload/v1797675206/elora.mp4', poster: 'https://res.cloudinary.com/u6essrxt/video/upload/so_1/v1797675206/elora.jpg', title: 'ELESTEPS ELORA in motion' },
      { src: 'https://res.cloudinary.com/u6essrxt/video/upload/v1797936293/Residential_home_elevator_advert__f1856dc0_1080p.mp4', poster: 'https://res.cloudinary.com/u6essrxt/video/upload/so_1/v1797936293/Residential_home_elevator_advert__f1856dc0_1080p.jpg', title: 'Residential home elevator advert' },
      { src: 'https://res.cloudinary.com/u6essrxt/video/upload/v1797936281/Residential_home_elevator_advert__491ec839_1080p.mp4', poster: 'https://res.cloudinary.com/u6essrxt/video/upload/so_1/v1797936281/Residential_home_elevator_advert__491ec839_1080p.jpg', title: 'Residential home elevator advert' }
    ]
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
    quickSpecs: [
      { label: 'Capacity', value: 'Max 6 persons' },
      { label: 'Floors', value: 'Up to G+5' },
      { label: 'Drive', value: 'MRL Traction' }
    ],
    specifications: {
      'Lift technology': 'MRL Traction',
      'Floor coverage': 'Up to G+5',
      'Passenger capacity': 'Maximum 6 persons',
      'Load capacity': '408 kg',
      'Operating speed': '0.65–1 m/s',
      'Minimum dimensions': '3 × 3 ft',
      'Power supply': 'Single-phase / Three-phase',
      'Door operation': 'Fully automatic',
      'Pit requirement': 'Pitless / 150 mm',
      Overhead: 'No overhead / 3,000 mm*',
      'Automatic Rescue Device (ARD)': 'Available'
    },
    features: [
      { title: 'Full-glass design', icon: 'PanelsTopLeft' },
      { title: 'Aluminium or iron structure', icon: 'Layers3' },
      { title: 'Iron and glass construction', icon: 'ShieldCheck' },
      { title: 'Fully automatic operation', icon: 'DoorOpen' },
      { title: 'Biometric access option', icon: 'ScanLine' },
      { title: '2-in-1 RFID and password lock', icon: 'Settings2' }
    ],
    overview: 'ELESTEPS AMORA begins with the footprint and routines of the home, providing a comfortable lift solution with an accessible, easy-to-use cabin.',
    bestFor: 'Duplex homes, existing residences and homes with limited installation space.',
    applications: ['Duplex homes', 'Existing residences', 'Compact landings'],
    gallery: [images.staircaseLift.src, images.interiors.foyer.src, images.liftDetail.src],
    videos: [
      { src: 'https://res.cloudinary.com/u6essrxt/video/upload/v1797675170/amora.mp4', poster: 'https://res.cloudinary.com/u6essrxt/video/upload/so_1/v1797675170/amora.jpg', title: 'ELESTEPS AMORA in motion' },
      { src: 'https://res.cloudinary.com/u6essrxt/video/upload/v1797675170/amora_II.mp4', poster: 'https://res.cloudinary.com/u6essrxt/video/upload/so_1/v1797675170/amora_II.jpg', title: 'ELESTEPS AMORA cabin walkthrough' }
    ]
  }
];

export const modelCategories = ['All', 'ELORA', 'AMORA'];

export const comparisonRows = [
  { label: 'Lift technology', values: ['Hydraulic', 'MRL Traction'] },
  { label: 'Floor coverage', values: ['Up to G+3', 'Up to G+5'] },
  { label: 'Passenger capacity', values: ['Maximum 2 persons', 'Maximum 6 persons'] },
  { label: 'Load capacity', values: ['180 kg*', '408 kg'] },
  { label: 'Operating speed', values: ['0.45 m/s', '0.65–1 m/s'] },
  { label: 'Minimum dimensions', values: ['3 × 3 ft', '3 × 3 ft'] },
  { label: 'Power supply', values: ['Single-phase', 'Single-phase / Three-phase'] },
  { label: 'Door operation', values: ['Manual / Electric', 'Fully automatic'] },
  { label: 'Pit requirement', values: ['Pitless / 150 mm', 'Pitless / 150 mm'] },
  { label: 'Overhead', values: ['3,000 mm', 'No overhead / 3,000 mm*'] },
  { label: 'Automatic Rescue Device (ARD)', values: ['Available', 'Available'] }
];
