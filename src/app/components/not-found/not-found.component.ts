import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-not-found',
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="missing">
      <h1>Page not found</h1>
      <p>That address does not match a page in this demo.</p>
      <a routerLink="/">Back to listings</a>
    </section>
  `,
  styleUrl: './not-found.component.css',
})
export class NotFoundComponent {}
