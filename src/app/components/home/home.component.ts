import { Component, ElementRef, ViewChild, inject } from '@angular/core';
import { HousingLocationComponent } from '../housing-location/housing-location.component';
import { HousingLocation } from '../../interfaces/housingLocation';
import { HousingService } from '../../service/housing.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [HousingLocationComponent],
  template: `
    <section class="search" aria-labelledby="search-heading">
      <div class="search-intro">
        <h1 id="search-heading">Find a place to live</h1>
        <p>Search by city, state, or housing name, then narrow the list by amenities.</p>
      </div>
      <form (submit)="onSubmit($event)">
        <label class="search-label" for="location-search">City, state, or name</label>
        <div class="search-row">
          <input
            id="location-search"
            #searchBox
            type="search"
            name="query"
            placeholder="Try Chicago, Oakland, or Hopeful"
            (input)="onSearchInput(searchBox.value)"
            autocomplete="off"
          />
          <button class="primary" type="submit">Search</button>
          <button class="secondary" type="button" (click)="clearFilters()" [disabled]="!hasActiveFilters">
            Clear
          </button>
        </div>
        <fieldset class="filters">
          <legend>Amenities</legend>
          <label class="filter-option">
            <input type="checkbox" [checked]="wifiOnly" (change)="onWifiChange($event)" />
            Wi-Fi
          </label>
          <label class="filter-option">
            <input type="checkbox" [checked]="laundryOnly" (change)="onLaundryChange($event)" />
            Laundry
          </label>
          <label class="filter-option">
            <input type="checkbox" [checked]="availableOnly" (change)="onAvailableChange($event)" />
            Units available
          </label>
        </fieldset>
      </form>
    </section>

    <p class="results-status" role="status" aria-live="polite" [class.is-error]="loadError">
      @if (loading) {
        Loading homes…
      } @else if (loadError) {
        Could not load homes. Refresh the page and try again.
      } @else {
        Showing {{ filteredLocationList.length }} of {{ housingLocationList.length }} homes
      }
    </p>

    @if (!loading && !loadError && filteredLocationList.length > 0) {
      <section class="results" aria-label="Housing results">
        @for (housingLocation of filteredLocationList; track housingLocation.id) {
          <app-housing-location [housingLocation]="housingLocation"></app-housing-location>
        }
      </section>
    }

    @if (!loading && !loadError && filteredLocationList.length === 0) {
      <section class="empty">
        <h2>No homes match these filters</h2>
        <p>Try another city, or clear the amenity filters to see the full list.</p>
        <button class="primary" type="button" (click)="clearFilters()">Show all homes</button>
      </section>
    }
  `,
  styleUrl: './home.component.css',
})
export class HomeComponent {
  @ViewChild('searchBox') private searchBox?: ElementRef<HTMLInputElement>;

  private readonly housingService = inject(HousingService);

  housingLocationList: HousingLocation[] = [];
  filteredLocationList: HousingLocation[] = [];
  searchText = '';
  wifiOnly = false;
  laundryOnly = false;
  availableOnly = false;
  loading = true;
  loadError = false;

  constructor() {
    this.loadLocations();
  }

  get hasActiveFilters(): boolean {
    return (
      this.searchText.length > 0 || this.wifiOnly || this.laundryOnly || this.availableOnly
    );
  }

  onSearchInput(value: string): void {
    this.searchText = value;
    this.updateResults();
  }

  onSubmit(event: Event): void {
    event.preventDefault();
    this.updateResults();
  }

  onWifiChange(event: Event): void {
    this.wifiOnly = this.isChecked(event);
    this.updateResults();
  }

  onLaundryChange(event: Event): void {
    this.laundryOnly = this.isChecked(event);
    this.updateResults();
  }

  onAvailableChange(event: Event): void {
    this.availableOnly = this.isChecked(event);
    this.updateResults();
  }

  clearFilters(): void {
    this.searchText = '';
    this.wifiOnly = false;
    this.laundryOnly = false;
    this.availableOnly = false;
    if (this.searchBox) {
      this.searchBox.nativeElement.value = '';
    }
    this.updateResults();
  }

  private loadLocations(): void {
    this.loading = true;
    this.loadError = false;
    this.housingService
      .getAllHousingLocations()
      .then((housingLocationList) => {
        this.housingLocationList = housingLocationList;
        this.updateResults();
      })
      .catch(() => {
        this.loadError = true;
      })
      .finally(() => {
        this.loading = false;
      });
  }

  private updateResults(): void {
    this.filteredLocationList = this.housingService.filterLocations(this.housingLocationList, {
      query: this.searchText,
      wifiOnly: this.wifiOnly,
      laundryOnly: this.laundryOnly,
      availableOnly: this.availableOnly,
    });
  }

  private isChecked(event: Event): boolean {
    return event.target instanceof HTMLInputElement && event.target.checked;
  }
}
