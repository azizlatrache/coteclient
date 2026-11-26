import { Organizer } from '../models/organizer';

// Liste statique des organisateurs (images dans public/images/organizers/)
export const ORGANIZERS: Organizer[] = [
  { id: 1, name: 'Sarra Ben Ali',   email: 'sarra.benali@esprit.tn',  picture: '/images/organizers/o1.jpg', university: 'ESPRIT' },
  { id: 2, name: 'Mehdi Trabelsi',  email: 'mehdi.trabelsi@enit.tn',  picture: '/images/organizers/o2.jpg', university: 'ENIT' },
  { id: 3, name: 'Ines Gharbi',     email: 'ines.gharbi@insat.tn',    picture: '/images/organizers/o3.jpg', university: 'INSAT' },
  { id: 4, name: 'Youssef Mansour', email: 'youssef.mansour@supcom.tn', picture: '/images/organizers/o4.jpg', university: "SUP'COM" }
];
