import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Conference } from '../../models/conference';
import { CONFERENCES } from '../../data/conferences';
import { RouterLink } from '@angular/router';
import { OrganizerList } from '../../components/organizer-list/organizer-list';

@Component({
  selector: 'app-list-conference',
  imports: [CommonModule, FormsModule, OrganizerList, RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class ListConference {
      //attribute
      listConferences: Conference[] = CONFERENCES;
      searchTitle: string = '';

      constructor() {}

      // recherche par titre (insensible à la casse, correspondance partielle)
      get filteredConferences(): Conference[] {
        const s = (this.searchTitle || '').trim().toLowerCase();
        return this.listConferences.filter(c => c.title.toLowerCase().includes(s));
      }

      participate(conference: Conference): void {
        conference.nbr_Participation++;
      }

}
