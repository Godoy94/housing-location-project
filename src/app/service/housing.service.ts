import { Injectable } from '@angular/core';
import { HousingLocation } from '../interfaces/housingLocation';

export interface HousingFilter {
  query: string;
  wifiOnly: boolean;
  laundryOnly: boolean;
  availableOnly: boolean;
}

@Injectable({
  providedIn: 'root',
})
export class HousingService {
  // Static asset so the demo runs on Vercel without json-server.
  private readonly locationsUrl = '/assets/locations.json';
  private locationsRequest?: Promise<HousingLocation[]>;

  getAllHousingLocations(): Promise<HousingLocation[]> {
    if (!this.locationsRequest) {
      this.locationsRequest = this.loadLocations();
    }
    return this.locationsRequest;
  }

  async getHousingLocationById(id: number): Promise<HousingLocation | undefined> {
    if (!Number.isFinite(id)) {
      return undefined;
    }
    const locations = await this.getAllHousingLocations();
    return locations.find((location) => location.id === id);
  }

  filterLocations(locations: HousingLocation[], criteria: HousingFilter): HousingLocation[] {
    const query = criteria.query.trim().toLowerCase();

    return locations.filter((location) => {
      const matchesQuery =
        query.length === 0 ||
        location.name.toLowerCase().includes(query) ||
        location.city.toLowerCase().includes(query) ||
        location.state.toLowerCase().includes(query);
      const matchesWifi = !criteria.wifiOnly || location.wifi;
      const matchesLaundry = !criteria.laundryOnly || location.laundry;
      const matchesAvailable = !criteria.availableOnly || location.availableUnits > 0;

      return matchesQuery && matchesWifi && matchesLaundry && matchesAvailable;
    });
  }

  submitApplication(firstName: string, lastName: string, email: string): void {
    console.log(
      `Homes application received: firstName: ${firstName}, lastName: ${lastName}, email: ${email}.`
    );
  }

  private async loadLocations(): Promise<HousingLocation[]> {
    try {
      const response = await fetch(this.locationsUrl);
      if (!response.ok) {
        throw new Error(`Could not load housing locations (${response.status}).`);
      }
      const data = (await response.json()) as { locations?: HousingLocation[] };
      return data.locations ?? [];
    } catch (error) {
      this.locationsRequest = undefined;
      throw error;
    }
  }
}
