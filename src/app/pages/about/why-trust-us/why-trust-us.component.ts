import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-why-trust-us',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './why-trust-us.component.html',
  styleUrl: './why-trust-us.component.scss',
})
export class WhyTrustUsComponent {

  metrics = [
    { number: '500+', label: 'Cases Investigated', fill: 92 },
    { number: '98%',    label: 'Recovery Success',   fill: 98 },
    { number: '24×7',   label: 'Incident Support',   fill: 100 },
    { number: '100%',   label: 'Evidence Integrity', fill: 100 },
  ];

  cards = [
    {
      title: 'Complete Confidentiality',
      desc: 'Strict NDAs and secure, access-controlled investigation environments protect every client\'s sensitive information at all times.',
      color: 'cyan',
      viewBox: '0 0 24 24',
      path: 'M3 11l19-9-9 19-2-8-8-2z',
    },
    {
      title: 'Legally Defensible Reports',
      desc: 'Reports prepared to ISO/IEC 27037 standards — suitable for courts, regulatory authorities and arbitration proceedings.',
      color: 'amber',
      viewBox: '0 0 24 24',
      path: 'M12 1v22M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6',
    },
    {
      title: 'Rapid Response',
      desc: 'Immediate 24×7 support during cyber incidents, ransomware attacks and time-sensitive digital investigations.',
      color: 'green',
      viewBox: '0 0 24 24',
      path: 'M13 10V3L4 14h7v7l9-11h-7z',
    },
    {
      title: 'Advanced Technology',
      desc: 'Industry-leading forensic software, AI-assisted analysis and enterprise-grade data recovery solutions.',
      color: 'cyan',
      viewBox: '0 0 24 24',
      path: 'M9 3H5a2 2 0 00-2 2v4m6-6h10a2 2 0 012 2v4M9 3v18m0 0h10a2 2 0 002-2V9M9 21H5a2 2 0 01-2-2V9m0 0h18',
    },
    {
      title: 'Experienced Team',
      desc: 'Certified investigators with extensive experience across government, corporate, legal and financial sectors.',
      color: 'amber',
      viewBox: '0 0 24 24',
      path: 'M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2M9 11a4 4 0 100-8 4 4 0 000 8zm8 4v6m3-3h-6',
    },
    {
      title: 'End-to-End Support',
      desc: 'From evidence acquisition to courtroom assistance — we stay involved throughout the entire investigation lifecycle.',
      color: 'green',
      viewBox: '0 0 24 24',
      path: 'M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2M12 11a4 4 0 100-8 4 4 0 000 8z',
    },
  ];
}
