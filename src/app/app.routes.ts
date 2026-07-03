import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import {AboutComponent} from './home/about/about.component';
import {AboutUsComponent} from './pages/about/about.component';
import {ContactComponent} from './pages/contact/contact.component';
import {ServicesPageComponent} from './pages/services/services.component';
import {LeasSupportComponent} from './pages/leas-support/leas-support.component';
import {DigitalForensicsComponent} from './pages/digital-forensics/digital-forensics.component';

export const routes: Routes = [
  {
    path: '',
    component: HomeComponent
  },
  {
    path: 'about',
    component: AboutUsComponent
  },
  {
    path: 'contact',
    component: ContactComponent
  },
  {
    path: 'services',
    component: ServicesPageComponent
  },
  {
    path: 'leas-support',
    component: LeasSupportComponent
  },
  {
    path: 'digital-forensics',
    component: DigitalForensicsComponent
  },
  {
    path: '**',
    redirectTo: ''
  }
];
