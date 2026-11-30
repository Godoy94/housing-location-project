import { Routes } from '@angular/router';
import { HomeComponent } from '../components/home/home.component';
import { DetailsComponent } from '../components/details/details.component';
import { NotFoundComponent } from '../components/not-found/not-found.component';

const routeConfig: Routes = [
  {
    path: '',
    component: HomeComponent,
    title: 'Homes',
  },
  {
    path: 'details/:id',
    component: DetailsComponent,
    title: 'Home details',
  },
  {
    path: '**',
    component: NotFoundComponent,
    title: 'Page not found',
  },
];

export default routeConfig;
