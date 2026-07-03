import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-process',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './process.component.html',
  styleUrl: './process.component.scss',
})
export class ProcessComponent {
  steps = [
    {
      number: '01',
      title: 'Case Assessment',
      desc: 'We define the scope, understand the incident, and establish a legal brief — identifying devices, platforms and data sources before any collection begins.',
      meta: 'Scope · Legal Brief · Briefing',
      color: 'cyan',
      viewBox: '0 0 24 24',
      path: 'M21 21l-4.35-4.35M11 19a8 8 0 100-16 8 8 0 000 16z',
    },
    {
      number: '02',
      title: 'Evidence Acquisition',
      desc: 'Forensically sound imaging of devices using write-blockers and industry-standard tools. Every acquisition is hash-verified and documented for chain of custody.',
      meta: 'SHA-256 · Write-Blocked · Chain of Custody',
      color: 'cyan',
      viewBox: '0 0 24 24',
      path: 'M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4m10-12v12m-5-5l5 5 5-5',
    },
    {
      number: '03',
      title: 'Deep Analysis',
      desc: 'Examination of recovered data, deleted files, metadata, communication logs, financial records and digital artefacts using certified forensic tools.',
      meta: 'Deleted Files · Metadata · Artefacts',
      color: 'amber',
      viewBox: '0 0 24 24',
      path: 'M9 3H5a2 2 0 00-2 2v4m6-6h10a2 2 0 012 2v4M9 3v18m0 0h10a2 2 0 002-2V9M9 21H5a2 2 0 01-2-2V9m0 0h18',
    },
    {
      number: '04',
      title: 'Correlation & Intelligence',
      desc: 'Timeline reconstruction, link analysis, OSINT, IPDR/CDR correlation and user activity mapping to build a complete picture of the incident.',
      meta: 'OSINT · CDR/IPDR · Timeline',
      color: 'amber',
      viewBox: '0 0 24 24',
      path: 'M13 10V3L4 14h7v7l9-11h-7z',
    },
    {
      number: '05',
      title: 'Reporting & Legal Support',
      desc: 'Comprehensive court-admissible forensic reports, expert witness testimony, and actionable recommendations — delivered with full legal defensibility.',
      meta: 'Court-Admissible · Expert Witness · ISO 27037',
      color: 'green',
      viewBox: '0 0 24 24',
      path: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z',
    },
  ];
}
