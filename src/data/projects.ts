export interface Project {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  technologies: string[];
  layout: 'right' | 'left' | 'center' | 'asymmetric' | 'wide';
  githubUrl?: string;
  features?: string[];
  imageUrl?: string;
}

export const projects: Project[] = [
  {
    id: 'planit',
    number: '01',
    title: 'PLANIT',
    subtitle: 'Task Management App',
    description: 'A task management app for organizing daily activities and plans. Features real-time data sync with Firebase, push notifications via FCM, and local persistence with SharedPreferences.',
    technologies: ['Flutter', 'Firebase', 'REST API', 'FCM', 'Cubit'],
    layout: 'right',
    githubUrl: 'https://github.com/code706714/plan_it.git',
    imageUrl: '/projects/planit.png',
    features: [
      'Built a task management app to organize daily activities and plans.',
      'Integrated Firebase for real-time data storage and synchronization.',
      'Integrated REST APIs for data fetching and synchronization.',
      'Implemented push notifications using Firebase Cloud Messaging (FCM).',
      'Used SharedPreferences for local data persistence; implemented add, edit, and delete task features.'
    ]
  },
  {
    id: 'khawla-school',
    number: '02',
    title: 'KHAWLA SCHOOL',
    subtitle: 'School Management App',
    description: 'A school management application with custom animations for enhanced user experience. Uses RESTful APIs for data synchronization and push notifications for updates.',
    technologies: ['Flutter', 'REST API', 'Cubit', 'Custom Animations', 'FCM'],
    layout: 'left',
    imageUrl: '/projects/khawla.png',
    features: [
      'Developed a school management application with custom animations for enhanced user experience.',
      'Integrated RESTful APIs for real-time data synchronization.',
      'Implemented push notifications for real-time updates.'
    ]
  },
  {
    id: 'sehty',
    number: '03',
    title: 'SEHTY',
    subtitle: 'Health & Appointments App',
    description: 'A health app for tracking habits and daily activities. Features appointment booking, meal tracking, and reminders with Firebase authentication and data storage.',
    technologies: ['Flutter', 'Firebase Auth', 'Firestore', 'Cubit'],
    layout: 'center',
    githubUrl: 'https://github.com/code706714/sahety.git',
    imageUrl: '/projects/sehty.png',
    features: [
      'Developed a health app to track user habits and daily activities, using Firebase for authentication and data storage, with meal tracking and reminder features.'
    ]
  },
  {
    id: 'bookia',
    number: '04',
    title: 'BOOKIA',
    subtitle: 'E-commerce App',
    description: 'A shopping application with product listing and details screens, connected to APIs for product data management.',
    technologies: ['Flutter', 'REST API', 'Dart'],
    layout: 'left',
    githubUrl: 'https://github.com/code706714/bookia5.git',
    imageUrl: '/projects/bookia.png',
    features: [
      'Built a shopping app with product listing and details screens.',
      'Connected to a fake API for products.'
    ]
  },
  {
    id: 'weather-app',
    number: '05',
    title: 'WEATHER APP',
    subtitle: 'Weather Forecasting App',
    description: 'A weather forecasting application providing current conditions and forecasts using a weather API.',
    technologies: ['Flutter', 'REST API', 'Cubit'],
    layout: 'right',
    githubUrl: 'https://github.com/code706714/whaether_app.git',
    imageUrl: '/projects/weather.png',
    features: [
      'Built a weather forecasting application providing current conditions and forecasts using a weather API.',
      'Implemented state management for efficient UI updates.',
      'Integrated REST APIs for real-time weather data.'
    ]
  },
  {
    id: 'animooo',
    number: '06',
    title: 'ANIMOOO',
    subtitle: 'Animal Adoption & Care App',
    description: 'An application for managing animal categories and details with user authentication.',
    technologies: ['Flutter', 'REST API'],
    layout: 'left',
    imageUrl: '/projects/animooo.png',
    features: [
      'Built an app with categories for different animals (Dogs, Cats, Rabbits).',
      'Implemented user authentication (Log In / Sign Up).',
      'Created forms for adding new categories with image upload functionality.'
    ]
  }
];
