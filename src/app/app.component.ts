import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterModule],
  template: `
    <a class="skip-link" href="#content">Skip to content</a>
    <main>
      <header class="brand-name">
        <a routerLink="/" aria-label="Homes, go to listings">
          <img class="brand-logo" src="/assets/logo.svg" alt="" />
        </a>
      </header>
      <section class="content" id="content" tabindex="-1">
        <router-outlet></router-outlet>
      </section>
    </main>
  `,
  styleUrls: ['./app.component.css'],
})
export class AppComponent {
  title = 'homes';
}
