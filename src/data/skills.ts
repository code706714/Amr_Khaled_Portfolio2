export interface SkillCategory {
  number: string;
  label: string;
  title: string;
  items: string[];
}

export const skills: SkillCategory[] = [
  { number: '01', label: 'BUILD', title: 'Framework & Language', items: ['Flutter', 'Dart'] },
  { number: '02', label: 'MANAGE', title: 'State Management', items: ['BLoC', 'Cubit', 'setState'] },
  { number: '03', label: 'ARCHITECT', title: 'Code Structure', items: ['Clean Architecture'] },
  { number: '04', label: 'CONNECT', title: 'APIs & Services', items: ['REST APIs (Dio)', 'Firebase Auth', 'Firestore', 'Cloud Functions', 'FCM'] },
  { number: '05', label: 'SHIP', title: 'Delivery', items: ['CI/CD', 'Git & GitHub'] },
  { number: '06', label: 'ENHANCE', title: 'Augmented Development', items: ['Prompt Engineering', 'AI-Assisted Development', 'Antigravity', 'Claude Code'] },
  { number: '07', label: 'SOLVE', title: 'Problem Solving', items: ['Debugging', 'UI/UX Implementation'] }
];
