import { Component } from '@angular/core';
import {VisionMissionComponent} from './vision-mission/vision-mission.component';
import {CompanyOverviewComponent} from './company-overview/company-overview.component';
import {LeadershipExpertiseComponent} from './leadership-expertise/leadership-expertise.component';
import {OurApproachComponent} from './our-approach/our-approach.component';
import {WhyTrustUsComponent} from './why-trust-us/why-trust-us.component';
import {IndustriesClientsComponent} from './industries-clients/industries-clients.component';
import {AboutComponent} from '../../home/about/about.component';

@Component({
  selector: 'app-about-us',
  standalone: true,
  imports: [
    CompanyOverviewComponent,
    VisionMissionComponent,
    LeadershipExpertiseComponent,
    OurApproachComponent,
    WhyTrustUsComponent,
    IndustriesClientsComponent,
    AboutComponent,
  ],
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss'
})
export class AboutUsComponent {

}
