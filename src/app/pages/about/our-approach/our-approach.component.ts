import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-our-approach',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './our-approach.component.html',
  styleUrl: './our-approach.component.scss',
})
export class OurApproachComponent {
  steps = [
    {
      number: '01',
      title: 'Understand & Assess',
      desc: 'We evaluate the incident, legal requirements, digital assets involved and define the precise scope of investigation before any action begins.',
      meta: 'Scope · Legal Brief · Asset Mapping',
      color: 'cyan',
      viewBox: '0 0 24 24',
      path: 'M21 21l-4.35-4.35M11 19a8 8 0 100-16 8 8 0 000 16z',
    },
    {
      number: '02',
      title: 'Evidence Collection',
      desc: 'Secure, write-blocked acquisition of digital evidence using industry-standard imaging — every step hash-verified and chain-of-custody documented.',
      meta: 'SHA-256 · Write-Blocked · Documented',
      color: 'cyan',
      viewBox: '0 0 24 24',
      path: 'M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4m10-12v12m-5-5l5 5 5-5',
    },
    {
      number: '03',
      title: 'Analysis & Investigation',
      desc: 'Advanced forensic examination, malware analysis, financial forensics, OSINT and cyber intelligence correlation to reconstruct the complete incident timeline.',
      meta: 'OSINT · Malware Analysis · Timeline',
      color: 'amber',
      viewBox: '0 0 24 24',
      path: 'M9 3H5a2 2 0 00-2 2v4m6-6h10a2 2 0 012 2v4M9 3v18m0 0h10a2 2 0 002-2V9M9 21H5a2 2 0 01-2-2V9m0 0h18',
    },
    {
      number: '04',
      title: 'Reporting',
      desc: 'Comprehensive, court-admissible reports with documented findings, evidence correlation and clear expert recommendations for next steps.',
      meta: 'Court-Admissible · ISO 27037',
      color: 'amber',
      viewBox: '0 0 24 24',
      path: 'M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8zm-1 0v6h6M8 13h8M8 17h5',
    },
    {
      number: '05',
      title: 'Support & Consultation',
      desc: 'Expert witness testimony, regulatory liaison, remediation guidance and continuous security improvement recommendations post-investigation.',
      meta: 'Expert Witness · Remediation',
      color: 'green',
      viewBox: '0 0 24 24',
      path: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z',
    },
  ];
}
