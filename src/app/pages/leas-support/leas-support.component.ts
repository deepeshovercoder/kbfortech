import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-leas-support',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './leas-support.component.html',
  styleUrl: './leas-support.component.scss',
})
export class LeasSupportComponent {

  heroBadges = ['CBI Empanelled', 'ED Support', 'ITD Empanelled', 'DRI Support', 'GST Authorities', 'Indian Police'];

  agencyStatus = [
    { name: 'Central Bureau of Investigation', status: 'EMPANELLED', color: 'green' },
    { name: 'Enforcement Directorate',          status: 'EMPANELLED', color: 'green' },
    { name: 'Income Tax Department',            status: 'EMPANELLED', color: 'green' },
    { name: 'Directorate of Revenue Intelligence', status: 'ACTIVE',  color: 'cyan' },
    { name: 'GST Authorities',                  status: 'ACTIVE',     color: 'cyan' },
    { name: 'Indian Police Services',           status: 'EMPANELLED', color: 'green' },
  ];

  capabilities = [
    {
      title: 'On-Site Evidence Acquisition',
      desc: 'Field teams available for immediate deployment during search & seizure',
      color: 'cyan',
      viewBox: '0 0 24 24',
      path: 'M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4m10-12v12m-5-5l5 5 5-5',
    },
    {
      title: 'Court-Admissible Reports',
      desc: 'ISO/IEC 27037 compliant documentation accepted in Indian courts',
      color: 'amber',
      viewBox: '0 0 24 24',
      path: 'M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8zm-1 0v6h6M8 13h8M8 17h5',
    },
    {
      title: 'Expert Witness Testimony',
      desc: 'Certified forensic experts available for court appearances nationwide',
      color: 'green',
      viewBox: '0 0 24 24',
      path: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z',
    },
    {
      title: 'Strict Confidentiality',
      desc: 'All case details handled under government-level security protocols',
      color: 'cyan',
      viewBox: '0 0 24 24',
      path: 'M3 11l19-9-9 19-2-8-8-2z',
    },
  ];

  investigationServices = [
    {
      title: 'Digital Evidence Acquisition',
      desc: 'Forensically sound, write-blocked acquisition from devices, servers and cloud platforms with SHA-256 hash verification and chain-of-custody documentation.',
      color: 'cyan',
      tags: ['Write-Blocked', 'SHA-256', 'Chain of Custody'],
      viewBox: '0 0 24 24',
      path: 'M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4m10-12v12m-5-5l5 5 5-5',
    },
    {
      title: 'Search & Seizure Support',
      desc: 'Expert field teams deployed during search operations to identify, preserve and image digital assets in compliance with CrPC and legal protocols.',
      color: 'amber',
      tags: ['On-Site', 'CrPC Compliant', 'Field Teams'],
      viewBox: '0 0 24 24',
      path: 'M21 21l-4.35-4.35M11 19a8 8 0 100-16 8 8 0 000 16z',
    },
    {
      title: 'Digital Evidence Examination',
      desc: 'Deep forensic analysis of seized devices — recovering deleted files, communications, metadata, browser history and application artefacts.',
      color: 'cyan',
      tags: ['Deleted Recovery', 'Metadata', 'Artefacts'],
      viewBox: '0 0 24 24',
      path: 'M9 3H5a2 2 0 00-2 2v4m6-6h10a2 2 0 012 2v4M9 3v18m0 0h10a2 2 0 002-2V9',
    },
    {
      title: 'CDR / IPDR Analysis',
      desc: 'Call detail record, IP detail record and tower dump analysis to reconstruct timelines, establish location history and identify suspect networks.',
      color: 'amber',
      tags: ['CDR', 'IPDR', 'Tower Dump', 'Timeline'],
      viewBox: '0 0 24 24',
      path: 'M18 20V10M12 20V4M6 20v-6',
    },
    {
      title: 'Cyber Crime & Fraud Investigation',
      desc: 'Investigation of online fraud, ransomware, business email compromise, social media crimes and financial cybercrime with full attribution support.',
      color: 'cyan',
      tags: ['BEC', 'Ransomware', 'Attribution'],
      viewBox: '0 0 24 24',
      path: 'M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z',
    },
    {
      title: 'Cryptocurrency Investigation',
      desc: 'Blockchain transaction tracing, wallet de-anonymization, exchange identification and crypto asset mapping for financial crime investigations.',
      color: 'amber',
      tags: ['Blockchain', 'Wallet Tracing', 'Crypto Forensics'],
      viewBox: '0 0 24 24',
      path: 'M12 1v22M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6',
    },
    {
      title: 'Financial Forensics & Revenue Leakage',
      desc: 'Transaction analysis, bank statement scrutiny, hawala detection, tax fraud investigation and revenue diversion identification.',
      color: 'green',
      tags: ['Transaction Analysis', 'Hawala', 'Tax Fraud'],
      viewBox: '0 0 24 24',
      path: 'M3 21h18M3 10h18M5 6l7-3 7 3M4 10v11M20 10v11M8 14v3M12 14v3M16 14v3',
    },
    {
      title: 'OSINT & Intelligence Gathering',
      desc: 'Open-source intelligence, social media profiling, digital footprint mapping, link analysis and suspect network reconstruction.',
      color: 'green',
      tags: ['OSINT', 'Link Analysis', 'Social Profiling'],
      viewBox: '0 0 24 24',
      path: 'M3 11l19-9-9 19-2-8-8-2z',
    },
    {
      title: 'Court & Expert Witness Support',
      desc: 'Certified forensic experts provide sworn testimony, evidence explanation and cross-examination support in criminal, civil and regulatory proceedings.',
      color: 'cyan',
      tags: ['Expert Testimony', 'Cross-Examination', 'PAN India'],
      viewBox: '0 0 24 24',
      path: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z',
    },
    {
      title: 'Forensic Reporting',
      desc: 'Comprehensive, structured forensic reports in standard judicial formats — findings documented to withstand legal scrutiny and cross-examination.',
      color: 'amber',
      tags: ['Judicial Format', 'ISO 27037', 'Court-Ready'],
      viewBox: '0 0 24 24',
      path: 'M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8zm-1 0v6h6M8 13h8M8 17h5',
    },
    {
      title: 'Training for LEA Officials',
      desc: 'Structured training programmes in digital evidence handling, cyber crime awareness, OSINT techniques and forensic tools for police and agency personnel.',
      color: 'green',
      tags: ['Training', 'Cyber Awareness', 'OSINT Skills'],
      viewBox: '0 0 24 24',
      path: 'M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253',
    },
    {
      title: 'Intelligence & Link Analysis',
      desc: 'Network mapping, relationship charting and entity resolution to build comprehensive suspect profiles and organizational crime maps.',
      color: 'green',
      tags: ['Network Mapping', 'Entity Resolution', 'Crime Maps'],
      viewBox: '0 0 24 24',
      path: 'M13 10V3L4 14h7v7l9-11h-7z',
    },
  ];

  processSteps = [
    {
      num: '01', title: 'Initial Brief & Legal Authorization',
      desc: 'Case briefing, legal warrant review and scope definition before any action begins',
      color: 'cyan', viewBox: '0 0 24 24',
      path: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z',
    },
    {
      num: '02', title: 'Evidence Acquisition',
      desc: 'Write-blocked imaging with hash verification and chain-of-custody documentation',
      color: 'cyan', viewBox: '0 0 24 24',
      path: 'M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4m10-12v12m-5-5l5 5 5-5',
    },
    {
      num: '03', title: 'Forensic Examination',
      desc: 'Deep analysis of all acquired evidence using certified tools and methodologies',
      color: 'amber', viewBox: '0 0 24 24',
      path: 'M21 21l-4.35-4.35M11 19a8 8 0 100-16 8 8 0 000 16z',
    },
    {
      num: '04', title: 'Intelligence & Correlation',
      desc: 'Timeline reconstruction, CDR/IPDR analysis, OSINT and link analysis',
      color: 'amber', viewBox: '0 0 24 24',
      path: 'M13 10V3L4 14h7v7l9-11h-7z',
    },
    {
      num: '05', title: 'Forensic Report & Court Support',
      desc: 'Court-ready reports and expert witness testimony for legal proceedings',
      color: 'green', viewBox: '0 0 24 24',
      path: 'M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8zm-1 0v6h6M8 13h8M8 17h5',
    },
  ];
}
