import { Component, Input } from '@angular/core';
import { HousingLocation } from '../../interfaces/housingLocation';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-housing-location',
  standalone: true,
  imports: [RouterLink],
  template: `
    <article class="listing">
      <img
        class="listing-photo"
        [src]="housingLocation.photo"
        [alt]="'Exterior of ' + housingLocation.name"
      />
      <h2 class="listing-heading">{{ housingLocation.name }}</h2>
      <p class="listing-location">{{ housingLocation.city }}, {{ housingLocation.state }}</p>
      <ul class="amenities">
        <li>
          {{ housingLocation.availableUnits }}
          {{ housingLocation.availableUnits === 1 ? 'unit' : 'units' }} available
        </li>
        <li [class.is-missing]="!housingLocation.wifi">
          {{ housingLocation.wifi ? 'Wi-Fi' : 'No Wi-Fi' }}
        </li>
        <li [class.is-missing]="!housingLocation.laundry">
          {{ housingLocation.laundry ? 'Laundry' : 'No laundry' }}
        </li>
      </ul>
      <a class="listing-link" [routerLink]="['/details', housingLocation.id]">
        Learn more<span class="visually-hidden"> about {{ housingLocation.name }}</span>
      </a>
    </article>
  `,
  styleUrl: './housing-location.component.css',
})
export class HousingLocationComponent {
  @Input({ required: true }) housingLocation!: HousingLocation;
}
