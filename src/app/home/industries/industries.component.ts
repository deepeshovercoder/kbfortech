import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-industries',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './industries.component.html',
  styleUrl: './industries.component.scss',
})
export class IndustriesComponent {
  industries = [
    {
      title: 'Law Enforcement Agencies',
      desc: 'Digital evidence acquisition, seizure analysis, cyber crime investigation, OSINT, CDR/IPDR analysis and expert court witness support.',
      color: 'cyan',
      viewBox: '0 0 24 24',
      path: 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z',
      tags: ['CBI', 'Indian Police', 'ITD', 'CERT-In'],
    },
    {
      title: 'Corporate Enterprises',
      desc: 'Corporate fraud investigation, insider threat analysis, vendor fraud examination, forensic audit and enterprise cyber security assessments.',
      color: 'amber',
      viewBox: '0 0 24 24',
      path: 'M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z M9 22V12h6v10',
      tags: ['Fraud Investigation', 'VAPT', 'GRC', 'Insider Threat'],
    },
    {
      title: 'Banking & Financial Services',
      desc: 'Financial forensics, transaction data analysis, revenue leakage assessment, regulatory compliance and cyber fraud investigation.',
      color: 'green',
      viewBox: '0 0 24 24',
      path: 'M3 21h18M3 10h18M5 6l7-3 7 3M4 10v11M20 10v11M8 14v3M12 14v3M16 14v3',
      tags: ['Financial Forensics', 'Fraud Analysis', 'Compliance'],
    },
    {
      title: 'Legal Professionals',
      desc: 'Court-admissible digital evidence, expert witness testimony, e-discovery, litigation support and chain-of-custody documentation.',
      color: 'cyan',
      viewBox: '0 0 24 24',
      path: 'M12 1v22M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6',
      tags: ['Expert Witness', 'e-Discovery', 'Court Reports'],
    },
    {
      title: 'Government & Public Sector',
      desc: 'Classified data investigation, cyber espionage response, national security forensics and intelligence gathering for government bodies.',
      color: 'amber',
      viewBox: '0 0 24 24',
      path: 'M2 20h20M4 20V10M20 20V10M10 20V14h4v6M12 10V4M2 10h20M6 10V6m12 4V6',
      tags: ['Intelligence', 'OSINT', 'Classified Data', 'National Security'],
    },
    {
      title: 'Technology Companies',
      desc: 'Cloud forensics, server investigation, malware analysis, vulnerability assessment, incident response and digital risk consulting.',
      color: 'green',
      viewBox: '0 0 24 24',
      path: 'M9 3H5a2 2 0 00-2 2v4m6-6h10a2 2 0 012 2v4M9 3v18m0 0h10a2 2 0 002-2V9M9 21H5a2 2 0 01-2-2V9m0 0h18',
      tags: ['Cloud Forensics', 'Malware Analysis', 'VAPT', 'IR'],
    },
  ];
}
