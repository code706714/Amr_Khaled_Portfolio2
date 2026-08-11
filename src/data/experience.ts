export interface Experience {
  company: string;
  role: string;
  period: string;
  responsibilities: string[];
  current: boolean;
}

export interface Training {
  institution: string;
  program: string;
  highlights: string[];
  certificateUrl?: string;
}

export const experiences: Experience[] = [
  {
    company: 'LE BIRDIO',
    role: 'Flutter Developer',
    period: 'July 2026 — Present',
    current: true,
    responsibilities: [
      'Building and maintaining Flutter applications as part of the mobile development team',
      'Integrating REST APIs and Firebase services into production features',
      'Applying Clean Architecture and Cubit/BLoC state management',
      'Using CI/CD pipelines to streamline builds and releases'
    ]
  },
  {
    company: 'ONEVERTY',
    role: 'Team Leader',
    period: '',
    current: false,
    responsibilities: [
      'Led a Flutter development team, coordinating tasks and delivery timelines',
      'Reviewed team members\' code and guided them on Clean Architecture and Cubit/BLoC best practices',
      'Mentored junior developers and supported their technical growth'
    ]
  }
];

export const trainings: Training[] = [
  {
    institution: 'DevelopersHup',
    program: 'Flutter Development Training',
    certificateUrl: 'https://drive.google.com/file/d/1lEjQ2ZYWOb6UkP7TKMC9-hWm7vgcANhB/view?usp=sharing',
    highlights: [
      'Clean Architecture, REST API integration, Firebase, and state management',
      'Built mobile application tasks with weekly deliverables',
      'Implemented push notifications using FCM'
    ]
  },
  {
    institution: 'Code Plus',
    program: 'Flutter Development Training',
    highlights: [
      'Mobile app development fundamentals and best practices',
      'Flutter, Firebase, REST API integration, and Cubit state management'
    ]
  }
];
