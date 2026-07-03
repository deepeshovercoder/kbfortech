import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-digital-forensics',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './digital-forensics.component.html',
  styleUrl: './digital-forensics.component.scss',
})
export class DigitalForensicsComponent {

  openFaq = 0;

  heroPills = ['Mobile Forensics', 'Cloud Forensics', 'Cyber Fraud', 'OSINT', 'CDR/IPDR', 'Cryptocurrency', 'Financial Forensics', 'Court-Admissible'];

  terminalLines = [
    { tag: '[INIT]',  color: 'cyan',  text: 'Mounting evidence image · device_exhibit_04.e01' },
    { tag: '[OK]',    color: 'green', text: 'SHA-256 hash verified · integrity confirmed' },
    { tag: '[SCAN]',  color: 'cyan',  text: 'Carving 2.4M artefacts from NAND flash...' },
    { tag: '[FOUND]', color: 'amber', text: '14 deleted WhatsApp threads recovered' },
    { tag: '[CHAIN]', color: 'cyan',  text: 'Chain of custody log updated · REF: KBF-0291' },
    { tag: '[DONE]',  color: 'green', text: 'Court-admissible report generated' },
  ];

  forensicsServices = [
    { name: 'Mobile Device Forensics',      desc: 'Physical & logical extraction from Android, iOS, tablets and feature phones', viewBox:'0 0 24 24', path:'M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z' },
    { name: 'Computer & Laptop Forensics',  desc: 'Disk imaging, deleted file recovery, browser artefacts and user activity', viewBox:'0 0 24 24', path:'M9 17H5a2 2 0 00-2 2h14a2 2 0 00-2-2h-4M9 17V9h6v8M9 9h6' },
    { name: 'Storage Disk Forensics',       desc: 'Sector-level imaging, file carving and artefact recovery from HDDs, SSDs, USBs', viewBox:'0 0 24 24', path:'M22 12H2M22 12a10 10 0 11-20 0 10 10 0 0120 0zM12 12v.01' },
    { name: 'Server Forensics',             desc: 'Log analysis, access timeline reconstruction and server intrusion investigation', viewBox:'0 0 24 24', path:'M2 20h20M4 4h16a2 2 0 012 2v10a2 2 0 01-2 2H4a2 2 0 01-2-2V6a2 2 0 012-2z' },
    { name: 'Cloud Forensics',              desc: 'Evidence acquisition from AWS, Azure, GCP, Google Drive and SaaS platforms', viewBox:'0 0 24 24', path:'M18 10h-1.26A8 8 0 109 20h9a5 5 0 000-10z' },
    { name: 'Network Forensics',            desc: 'Packet capture, intrusion detection, traffic reconstruction and log correlation', viewBox:'0 0 24 24', path:'M9 3H5a2 2 0 00-2 2v4m6-6h10a2 2 0 012 2v4M9 3v18m0 0h10a2 2 0 002-2V9M9 21H5a2 2 0 01-2-2V9m0 0h18' },
    { name: 'Email Forensics',              desc: 'Header analysis, spoofing detection, phishing investigation and mailbox recovery', viewBox:'0 0 24 24', path:'M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2zm0 0l8 9 8-9' },
    { name: 'Digital Evidence Preservation', desc: 'Write-blocked imaging, SHA-256 verification and chain-of-custody compliance', viewBox:'0 0 24 24', path:'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z' },
  ];

  cyberServices = [
    { name: 'Cyber Fraud Investigation',    desc: 'BEC, online fraud, account takeover and digital scam attribution', viewBox:'0 0 24 24', path:'M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z' },
    { name: 'Cyber Crime Investigation',    desc: 'Ransomware, hacking, darknet and cyber espionage investigation', viewBox:'0 0 24 24', path:'M21 21l-4.35-4.35M11 19a8 8 0 100-16 8 8 0 000 16z' },
    { name: 'Financial Forensics',          desc: 'Transaction analysis, money trail reconstruction and fraud attribution', viewBox:'0 0 24 24', path:'M3 21h18M3 10h18M5 6l7-3 7 3M4 10v11M20 10v11' },
    { name: 'Cryptocurrency Investigation', desc: 'Blockchain tracing, wallet attribution and crypto-crime forensics', viewBox:'0 0 24 24', path:'M12 1v22M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6' },
    { name: 'OSINT & Intelligence',         desc: 'Social profiling, link analysis and digital footprint mapping', viewBox:'0 0 24 24', path:'M3 11l19-9-9 19-2-8-8-2z' },
    { name: 'Revenue Leakage Assessment',   desc: 'Hidden diversion, hawala detection and financial discrepancy analysis', viewBox:'0 0 24 24', path:'M18 20V10M12 20V4M6 20v-6' },
  ];

  dataServices = [
    { name: 'Media Artefact Analysis',   desc: 'Video authentication, image tampering detection and metadata extraction', viewBox:'0 0 24 24', path:'M15 10l4.553-2.069A1 1 0 0121 8.82v6.36a1 1 0 01-1.447.89L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z' },
    { name: 'Bank Statement Analysis',   desc: 'Structured analysis of transactions, entries and account movement patterns', viewBox:'0 0 24 24', path:'M3 21h18M3 10h18M5 6l7-3 7 3M4 10v11M20 10v11' },
    { name: 'Financial Data Analysis',   desc: 'Large-volume financial dataset processing for investigation and compliance', viewBox:'0 0 24 24', path:'M18 20V10M12 20V4M6 20v-6' },
    { name: 'Document Analysis',         desc: 'Forgery detection, metadata audit and digital document authentication', viewBox:'0 0 24 24', path:'M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8zm-1 0v6h6M8 13h8M8 17h5' },
    { name: 'CDR & IPDR Analysis',       desc: 'Call records, IP records and tower dump analysis for timeline reconstruction', viewBox:'0 0 24 24', path:'M13 10V3L4 14h7v7l9-11h-7z' },
  ];

  processSteps = [
    { num:'01', title:'Case Assessment',       desc:'Scope, legal requirements and digital asset identification before any action', meta:'Scope · Legal Brief', color:'cyan',  viewBox:'0 0 24 24', path:'M21 21l-4.35-4.35M11 19a8 8 0 100-16 8 8 0 000 16z' },
    { num:'02', title:'Evidence Acquisition',  desc:'Write-blocked imaging with SHA-256 verification and custody documentation', meta:'SHA-256 · Write-Blocked', color:'cyan',  viewBox:'0 0 24 24', path:'M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4m10-12v12m-5-5l5 5 5-5' },
    { num:'03', title:'Forensic Analysis',     desc:'Deep examination of artefacts, deleted files, metadata and communications', meta:'Artefacts · Metadata', color:'amber', viewBox:'0 0 24 24', path:'M9 3H5a2 2 0 00-2 2v4m6-6h10a2 2 0 012 2v4M9 3v18' },
    { num:'04', title:'Intelligence & Correlation', desc:'Timeline reconstruction, OSINT, CDR/IPDR and link analysis', meta:'OSINT · CDR/IPDR', color:'amber', viewBox:'0 0 24 24', path:'M13 10V3L4 14h7v7l9-11h-7z' },
    { num:'05', title:'Report & Court Support',desc:'Court-admissible reports and expert witness testimony', meta:'ISO 27037 · Expert Witness', color:'green', viewBox:'0 0 24 24', path:'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z' },
  ];

  industries = [
    { name:'Law Enforcement & CBI', color:'cyan',  viewBox:'0 0 24 24', path:'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z' },
    { name:'Banking & Finance',     color:'amber', viewBox:'0 0 24 24', path:'M3 21h18M3 10h18M5 6l7-3 7 3M4 10v11M20 10v11' },
    { name:'Corporate Enterprises', color:'cyan',  viewBox:'0 0 24 24', path:'M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z' },
    { name:'Legal Professionals',   color:'amber', viewBox:'0 0 24 24', path:'M12 1v22M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6' },
    { name:'Government Bodies',     color:'green', viewBox:'0 0 24 24', path:'M2 20h20M4 20V10M20 20V10M10 20V14h4v6M12 10V4' },
    { name:'Technology Companies',  color:'green', viewBox:'0 0 24 24', path:'M9 3H5a2 2 0 00-2 2v4m6-6h10a2 2 0 012 2v4M9 3v18' },
  ];

  stats = [
    { number:'500+', label:'Cases Resolved',       fill: 92 },
    { number:'98%',    label:'Data Recovery Rate',   fill: 98 },
    { number:'100%',   label:'Evidence Integrity',   fill: 100 },
    { number:'24×7',   label:'Incident Response',    fill: 100 },
  ];

  certifications = ['ISO/IEC 27037', 'CBI Empanelled', 'Court-Admissible', 'PAN India Operations'];

  faqs = [
    { q: 'Is digital evidence collected by KB ForTech admissible in Indian courts?',
      a: 'Yes. All our evidence acquisition follows ISO/IEC 27037 standards with documented chain of custody — accepted in criminal, civil and regulatory proceedings across India.' },
    { q: 'What types of devices and platforms can you forensically examine?',
      a: 'We examine mobile devices (Android/iOS), computers, servers, cloud platforms (AWS, Azure, GCP, Google Drive), network infrastructure, email systems, SSDs, HDDs and external storage.' },
    { q: 'Can you recover deleted or encrypted data as evidence?',
      a: 'Yes. We use advanced file carving, sector-level imaging and decryption techniques to recover deleted, encrypted and overwritten data while preserving its evidentiary integrity.' },
    { q: 'Do you investigate cryptocurrency and blockchain crimes?',
      a: 'Yes. We provide blockchain transaction tracing, wallet attribution, exchange identification and crypto-asset mapping for financial crime and fraud investigations.' },
    { q: 'How quickly can you respond to a cyber incident?',
      a: 'Our 24×7 response team can mobilize immediately for urgent incidents. Early response is critical — it preserves volatile evidence and limits damage before it escalates.' },
    { q: 'What is OSINT and how do you use it in investigations?',
      a: 'OSINT (Open-Source Intelligence) involves collecting and analyzing publicly available data — social media, domain records, IP data, dark web sources — to build suspect profiles and establish attribution in digital investigations.' },
  ];

  toggleFaq(i: number): void {
    this.openFaq = this.openFaq === i ? -1 : i;
  }
}
