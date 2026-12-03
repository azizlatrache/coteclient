import { Conference } from '../models/conference';
import { ORGANIZERS } from './organizers';

export const CONFERENCES: Conference[] = [
  {
    id: 1,
    title: 'Angular Conference',
    description: 'Angular Conference Developer',
    address: 'ESPRIT-Tunisia',
    nbr_Max: 50,
    nbr_Participation: 48,
    date: '10-12-2026',
    picture: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSv8Q9Y17iP9yV07pJQIuBtfKqoy5nKcP_GiIamFG9udg&s=10',
    organizers: [ORGANIZERS[0], ORGANIZERS[1]],
  },
  {
    id: 2,
    title: 'Angular React',
    description: 'Angular Conference Developer',
    address: 'ESPRIT-Tunisia',
    nbr_Max: 50,
    nbr_Participation: 50,
    date: '10-11-2026',
    picture: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR5agxXUSsI3J6nJYssKdxaZEO5xpTCsh4P6U4qKGXH2w&s=10',
    organizers: [ORGANIZERS[1], ORGANIZERS[2], ORGANIZERS[3]],
  },
  {
    id: 3,
    title: 'Cloud & DevOps Day',
    description: 'Microservices, Docker et CI/CD',
    address: 'Technopole El Ghazala',
    nbr_Max: 80,
    nbr_Participation: 35,
    date: '18-12-2026',
    picture: '/images/conferences/c3.jpg',
    organizers: [ORGANIZERS[3]],
  },
  {
    id: 4,
    title: 'Intelligence Artificielle',
    description: 'IA appliquée et Machine Learning',
    address: 'Cité des Sciences, Tunis',
    nbr_Max: 40,
    nbr_Participation: 12,
    date: '08-01-2027',
    picture: '/images/conferences/c4.jpg',
    organizers: [],
  },
];
