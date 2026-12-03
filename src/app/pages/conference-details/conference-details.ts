import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CONFERENCES } from '../../data/conferences';
import { Conference } from '../../models/conference';

@Component({
  selector: 'app-conference-details',
  imports: [CommonModule, RouterLink],
  templateUrl: './conference-details.html',
  styleUrl: './conference-details.css',
})
export class ConferenceDetails {
  readonly conference: Conference | undefined;

  constructor(route: ActivatedRoute) {
    const id = Number(route.snapshot.paramMap.get('id'));
    this.conference = CONFERENCES.find((item) => item.id === id);
  }
}
