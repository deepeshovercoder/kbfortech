import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-why-choose',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './why-choose.component.html',
  styleUrl: './why-choose.component.scss',
})
export class WhyChooseComponent {

  featuresLeft = [
    {
      title: 'Court-Admissible Evidence',
      desc: 'ISO/IEC 27037 compliant reporting accepted in Indian courts',
      color: 'cyan',
      viewBox: '0 0 24 24',
      path: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z',
    },
    {
      title: 'Empanelled with CBI & ITD',
      desc: 'Trusted by India\'s premier investigative agencies',
      color: 'amber',
      viewBox: '0 0 24 24',
      path: 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z',
    },
    {
      title: 'Certified Forensic Experts',
      desc: 'CEH, CHFI & industry-certified multidisciplinary team',
      color: 'cyan',
      viewBox: '0 0 24 24',
      path: 'M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z',
    },
  ];

  featuresRight = [
    {
      title: '24×7 Incident Response',
      desc: 'Round-the-clock team for emergencies and cyber incidents',
      color: 'green',
      viewBox: '0 0 24 24',
      path: 'M13 10V3L4 14h7v7l9-11h-7z',
    },
    {
      title: 'Absolute Confidentiality',
      desc: 'Strict NDA protocols on every engagement, without exception',
      color: 'amber',
      viewBox: '0 0 24 24',
      path: 'M3 11l19-9-9 19-2-8-8-2z',
    },
    {
      title: 'PAN India Operations',
      desc: 'Field labs and response teams across metros & tier-2 cities',
      color: 'green',
      viewBox: '0 0 24 24',
      path: 'M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 010-5 2.5 2.5 0 010 5z',
    },
  ];

  stats = [
    { number: '500+', label: 'Cases Resolved' },
    { number: '98%',    label: 'Data Recovery Rate' },
    { number: '5+',    label: 'Years of Expertise' },
    { number: '24×7',   label: 'Incident Response' },
    { number: '100%',   label: 'Confidential' },
  ];
}
