import { Component } from '@angular/core';
import {HeroComponent} from '../../shared/components/hero/hero.component';
import {AboutComponent} from '../../home/about/about.component';
import {ServicesComponent} from '../../home/services/services.component';
import {WhyChooseComponent} from '../../home/why-choose/why-choose.component';
import {IndustriesComponent} from '../../home/industries/industries.component';
import {ProcessComponent} from '../../home/process/process.component';
import {TechnologiesComponent} from '../../home/technologies/technologies.component';
import {BenefitsComponent} from '../../home/benefits/benefits.component';
import {FaqComponent} from '../../home/faq/faq.component';
import {ContactCtaComponent} from '../../home/contact-cta/contact-cta.component';
import {TrustComponent} from '../../home/trust/trust.component';

@Component({
  selector: 'app-home',
  imports: [HeroComponent, AboutComponent, ServicesComponent, WhyChooseComponent, IndustriesComponent, ProcessComponent, TechnologiesComponent, BenefitsComponent, FaqComponent, ContactCtaComponent, TrustComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
  standalone: true,
})
export class HomeComponent {

}
