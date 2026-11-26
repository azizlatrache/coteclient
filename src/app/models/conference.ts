//Conference is DTO class declared on the backendSide
//Best practice we need to declare it as interface
import { Organizer } from './organizer';

export class Conference {
    id: number;
    title: string;
    description: string;
    picture: string;
    address: string;
    nbr_Max: number;
    nbr_Participation: number;
    date: string;
    organizers: Organizer[];
}
