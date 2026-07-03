import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-company-overview',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './company-overview.component.html',
  styleUrl: './company-overview.component.scss',
})
export class CompanyOverviewComponent {

  highlights = [
    {
      title: 'Legally Defensible Evidence',
      desc: 'ISO/IEC 27037 compliant — accepted in any Indian court of law',
      color: 'cyan',
      viewBox: '0 0 24 24',
      path: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z',
    },
    {
      title: 'Full-Spectrum Investigation',
      desc: 'Digital, cyber, financial and OSINT investigations under one roof',
      color: 'amber',
      viewBox: '0 0 24 24',
      path: 'M21 21l-4.35-4.35M11 19a8 8 0 100-16 8 8 0 000 16z',
    },
    {
      title: 'Absolute Confidentiality',
      desc: 'Strict NDA protocols and secure evidence handling on every engagement',
      color: 'green',
      viewBox: '0 0 24 24',
      path: 'M3 11l19-9-9 19-2-8-8-2z',
    },
  ];

  whyList = [
    'Digital Forensics & Incident Response',
    'Certified Data Recovery Specialists',
    'Cyber Fraud & Financial Investigation',
    'Empanelled with CBI, ITD & Indian Police',
    'End-to-End Chain of Custody Compliance',
    'Expert Witness & Court Testimony Support',
  ];

  stats = [
    { number: '500+', label: 'Cases Resolved' },
    { number: '98%',    label: 'Data Recovery Rate' },
    { number: '5+',    label: 'Years of Expertise' },
    { number: '100%',   label: 'Confidential' },
  ];
}
