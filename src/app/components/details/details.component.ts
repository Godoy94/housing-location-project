import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { HousingService } from '../../service/housing.service';
import { HousingLocation } from '../../interfaces/housingLocation';

@Component({
  selector: 'app-details',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  template: `
    @if (loading) {
      <p role="status">Loading home…</p>
    } @else if (loadError) {
      <section class="missing">
        <h1>Could not load this home</h1>
        <p>Refresh the page and try again.</p>
        <a class="back-link" routerLink="/">Back to listings</a>
      </section>
    } @else if (housingLocation) {
      <article class="listing-detail">
        <a class="back-link" routerLink="/">Back to listings</a>
        <img
          class="listing-photo"
          [src]="housingLocation.photo"
          [alt]="'Exterior of ' + housingLocation.name"
        />
        <section class="listing-description">
          <h1 class="listing-heading">{{ housingLocation.name }}</h1>
          <p class="listing-location">{{ housingLocation.city }}, {{ housingLocation.state }}</p>
        </section>
        <section class="listing-features" aria-labelledby="about-heading">
          <h2 class="section-heading" id="about-heading">About this housing location</h2>
          <ul>
            <li>
              {{ housingLocation.availableUnits }}
              {{ housingLocation.availableUnits === 1 ? 'unit' : 'units' }} available
            </li>
            <li>Wi-Fi: {{ housingLocation.wifi ? 'Yes' : 'No' }}</li>
            <li>Laundry: {{ housingLocation.laundry ? 'Yes' : 'No' }}</li>
          </ul>
        </section>
        <section class="listing-apply" aria-labelledby="apply-heading">
          <h2 class="section-heading" id="apply-heading">Apply now to live here</h2>
          @if (submitted) {
            <p class="confirmation" role="status">
              Thanks, {{ submittedName }}. This demo recorded your application on this page only.
              Nothing was sent to a server.
            </p>
          } @else {
            <form [formGroup]="applyForm" (ngSubmit)="submitApplication()" novalidate>
              <label for="first-name">First name</label>
              <input
                id="first-name"
                type="text"
                formControlName="firstName"
                autocomplete="given-name"
                required
                [attr.aria-invalid]="fieldError('firstName') ? true : null"
                [attr.aria-describedby]="fieldError('firstName') ? 'first-name-error' : null"
              />
              @if (fieldError('firstName'); as error) {
                <p class="field-error" id="first-name-error">{{ error }}</p>
              }

              <label for="last-name">Last name</label>
              <input
                id="last-name"
                type="text"
                formControlName="lastName"
                autocomplete="family-name"
                required
                [attr.aria-invalid]="fieldError('lastName') ? true : null"
                [attr.aria-describedby]="fieldError('lastName') ? 'last-name-error' : null"
              />
              @if (fieldError('lastName'); as error) {
                <p class="field-error" id="last-name-error">{{ error }}</p>
              }

              <label for="email">Email</label>
              <input
                id="email"
                type="email"
                formControlName="email"
                autocomplete="email"
                required
                [attr.aria-invalid]="fieldError('email') ? true : null"
                [attr.aria-describedby]="fieldError('email') ? 'email-error' : null"
              />
              @if (fieldError('email'); as error) {
                <p class="field-error" id="email-error">{{ error }}</p>
              }

              <button type="submit" class="primary">Apply now</button>
            </form>
          }
        </section>
      </article>
    } @else {
      <section class="missing">
        <h1>Home not found</h1>
        <p>That listing is not in the catalog.</p>
        <a class="back-link" routerLink="/">Back to listings</a>
      </section>
    }
  `,
  styleUrl: './details.component.css',
})
export class DetailsComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly housingService = inject(HousingService);

  housingLocation: HousingLocation | undefined;
  loading = true;
  loadError = false;
  submitted = false;
  submittedName = '';
  private attemptedSubmit = false;

  applyForm = new FormGroup({
    firstName: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.maxLength(80)],
    }),
    lastName: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.maxLength(80)],
    }),
    email: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.email, Validators.maxLength(120)],
    }),
  });

  constructor() {
    const housingLocationId = Number(this.route.snapshot.paramMap.get('id'));
    this.housingService
      .getHousingLocationById(housingLocationId)
      .then((housingLocation) => {
        this.housingLocation = housingLocation;
      })
      .catch(() => {
        this.loadError = true;
      })
      .finally(() => {
        this.loading = false;
      });
  }

  fieldError(name: 'firstName' | 'lastName' | 'email'): string | null {
    const control = this.applyForm.controls[name];
    if (control.valid || !(control.touched || this.attemptedSubmit)) {
      return null;
    }
    if (control.hasError('required')) {
      return name === 'email' ? 'Enter an email address.' : 'Enter a name.';
    }
    if (control.hasError('email')) {
      return 'Enter a valid email address.';
    }
    if (control.hasError('maxlength')) {
      return 'This is too long.';
    }
    return 'Check this field.';
  }

  submitApplication(): void {
    this.attemptedSubmit = true;
    if (this.applyForm.invalid) {
      this.applyForm.markAllAsTouched();
      return;
    }

    const { firstName, lastName, email } = this.applyForm.getRawValue();
    this.housingService.submitApplication(firstName, lastName, email);
    this.submittedName = firstName;
    this.submitted = true;
  }
}
