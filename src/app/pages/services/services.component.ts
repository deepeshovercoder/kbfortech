import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './services.component.html',
  styleUrl: './services.component.scss',
})
export class ServicesPageComponent {

  heroPills = [
    'Digital Forensics', 'Data Recovery', 'LEAs Support',
    'Cyber Investigation', 'VAPT', 'Forensic Audit',
    'OSINT', 'Risk Management',
  ];

  // ── Section 1
  forensicsServices = [
    { name: 'Mobile Device Forensics',      desc: 'Full physical & logical extraction from Android, iOS, feature phones and tablets', viewBox:'0 0 24 24', path:'M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z' },
    { name: 'Computer & Laptop Forensics',  desc: 'Disk imaging, deleted file recovery, browser artefacts and user activity analysis', viewBox:'0 0 24 24', path:'M9 17H5a2 2 0 00-2 2h14a2 2 0 00-2-2h-4zm0 0V9m0 8h6M9 9h6m0 0V7a2 2 0 00-2-2H11a2 2 0 00-2 2v2' },
    { name: 'Cloud Forensics',              desc: 'Evidence acquisition from AWS, Azure, GCP, OneDrive, Google Drive and SaaS platforms', viewBox:'0 0 24 24', path:'M18 10h-1.26A8 8 0 109 20h9a5 5 0 000-10z' },
    { name: 'Network Forensics',            desc: 'Packet capture analysis, intrusion detection, traffic reconstruction and log analysis', viewBox:'0 0 24 24', path:'M9 3H5a2 2 0 00-2 2v4m6-6h10a2 2 0 012 2v4M9 3v18m0 0h10a2 2 0 002-2V9M9 21H5a2 2 0 01-2-2V9m0 0h18' },
    { name: 'Email Forensics',              desc: 'Header analysis, spoofing detection, phishing investigation and mailbox recovery', viewBox:'0 0 24 24', path:'M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2zm0 0l8 9 8-9' },
    { name: 'Storage Disk Forensics',       desc: 'Sector-level imaging, file carving and artefact recovery from HDDs, SSDs and USBs', viewBox:'0 0 24 24', path:'M22 12H2M22 12a10 10 0 11-20 0 10 10 0 0120 0zM12 12v.01' },
    { name: 'Malware Forensics',            desc: 'Static and dynamic malware analysis, ransomware investigation and IOC extraction', viewBox:'0 0 24 24', path:'M12 9v2m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z' },
    { name: 'Memory Forensics',             desc: 'RAM acquisition, process injection analysis and volatile evidence preservation', viewBox:'0 0 24 24', path:'M9 3H5a2 2 0 00-2 2v4m6-6h10a2 2 0 012 2v4M9 3v18' },
    { name: 'Social Media Forensics',       desc: 'Profile analysis, deleted post recovery and online identity attribution', viewBox:'0 0 24 24', path:'M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2M9 11a4 4 0 100-8 4 4 0 000 8zm14 2l-3-3m0 0a5 5 0 10-7 7 5 5 0 007-7z' },
    { name: 'Database & Audio/Video Analysis', desc: 'Corrupted database recovery, media file authentication and tampering detection', viewBox:'0 0 24 24', path:'M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z' },
    { name: 'Forensic Reporting',           desc: 'Court-ready reports following ISO/IEC 27037 with full chain-of-custody documentation', viewBox:'0 0 24 24', path:'M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8zm-1 0v6h6M8 13h8M8 17h5' },
    { name: 'Digital Evidence Preservation', desc: 'Write-blocked imaging, hash verification and legally compliant evidence storage', viewBox:'0 0 24 24', path:'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z' },
  ];

  // ── Section 2
  recoveryServices = [
    { name: 'Hard Disk Data Recovery',    desc: 'Mechanical failure, head crash and platter damage recovery in clean-room facility', viewBox:'0 0 24 24', path:'M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4m10-12v12m-5-5l5 5 5-5' },
    { name: 'SSD Data Recovery',          desc: 'NAND flash recovery, controller failure and firmware corruption remediation', viewBox:'0 0 24 24', path:'M22 12H2M22 12a10 10 0 11-20 0 10 10 0 0120 0z' },
    { name: 'RAID & Server Recovery',     desc: 'RAID 0/1/5/6/10 reconstruction and enterprise server data restoration', viewBox:'0 0 24 24', path:'M9 3H5a2 2 0 00-2 2v4m6-6h10a2 2 0 012 2v4M9 3v18m0 0h10a2 2 0 002-2V9' },
    { name: 'Mobile Data Recovery',       desc: 'Deleted messages, media, contacts and app data from all Android and iOS devices', viewBox:'0 0 24 24', path:'M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z' },
    { name: 'NAS & Storage Recovery',     desc: 'Network-attached storage, Synology, QNAP and enterprise NAS system recovery', viewBox:'0 0 24 24', path:'M2 20h20M4 4h16a2 2 0 012 2v10a2 2 0 01-2 2H4a2 2 0 01-2-2V6a2 2 0 012-2z' },
    { name: 'CCTV / DVR Recovery',        desc: 'Overwritten, corrupted and formatted surveillance footage recovery', viewBox:'0 0 24 24', path:'M15 10l4.553-2.069A1 1 0 0121 8.82v6.36a1 1 0 01-1.447.89L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z' },
    { name: 'USB & Memory Card Recovery', desc: 'Flash drive, SD card, CF card and pen drive data restoration', viewBox:'0 0 24 24', path:'M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z' },
    { name: 'Deleted File Recovery',      desc: 'Recovery of deleted, overwritten and permanently erased files from any OS', viewBox:'0 0 24 24', path:'M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6' },
    { name: 'Corrupted Database Recovery',desc: 'Oracle, SQL Server, MySQL and MongoDB corruption repair and data extraction', viewBox:'0 0 24 24', path:'M3 5a2 2 0 012-2h14a2 2 0 012 2v2H3V5zm0 4h18v10a2 2 0 01-2 2H5a2 2 0 01-2-2V9z' },
    { name: 'Formatted Drive Recovery',   desc: 'Quick and full format recovery from Windows, macOS and Linux file systems', viewBox:'0 0 24 24', path:'M13 10V3L4 14h7v7l9-11h-7z' },
  ];

  // ── Section 3
  leasServices = [
    { name: 'Digital Evidence Acquisition',    desc: 'Forensic seizure and imaging during search operations following legal protocols', viewBox:'0 0 24 24', path:'M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4m10-12v12m-5-5l5 5 5-5' },
    { name: 'Search & Seizure Data Analysis',  desc: 'Rapid on-site triage and analysis of seized digital devices and storage media', viewBox:'0 0 24 24', path:'M21 21l-4.35-4.35M11 19a8 8 0 100-16 8 8 0 000 16z' },
    { name: 'CDR & IPDR Analysis',             desc: 'Call detail record, IP detail record and tower location analysis for investigations', viewBox:'0 0 24 24', path:'M18 20V10M12 20V4M6 20v-6' },
    { name: 'Intelligence & Link Analysis',    desc: 'Network mapping, relationship analysis and suspect profiling from digital data', viewBox:'0 0 24 24', path:'M13 10V3L4 14h7v7l9-11h-7z' },
    { name: 'Cyber Fraud Investigation',       desc: 'Online fraud, BEC, phishing and financial cybercrime investigation and attribution', viewBox:'0 0 24 24', path:'M12 9v2m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z' },
    { name: 'Cryptocurrency Investigation',    desc: 'Blockchain tracing, wallet attribution and crypto-crime forensic investigation', viewBox:'0 0 24 24', path:'M12 1v22M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6' },
    { name: 'OSINT & Intelligence Gathering',  desc: 'Open-source intelligence, social profiling and digital footprint investigation', viewBox:'0 0 24 24', path:'M3 11l19-9-9 19-2-8-8-2z' },
    { name: 'Financial Forensics',             desc: 'Transaction analysis, money trail reconstruction and financial fraud investigation', viewBox:'0 0 24 24', path:'M3 21h18M3 10h18M5 6l7-3 7 3M4 10v11M20 10v11' },
    { name: 'Revenue Leakage Assessment',      desc: 'Identification of financial discrepancies, tax fraud and hidden revenue diversion', viewBox:'0 0 24 24', path:'M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z' },
    { name: 'Court & Expert Witness Support',  desc: 'ISO/IEC 27037 compliant reports and expert testimony in courts across India', viewBox:'0 0 24 24', path:'M12 1v22M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6' },
  ];

  // ── Section 4
  corporateServices = [
    { name: 'VAPT — Vulnerability Assessment', desc: 'Network, web app, API and mobile application penetration testing and reporting', viewBox:'0 0 24 24', path:'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z' },
    { name: 'Incident Response',               desc: '24×7 rapid response for ransomware, data breach and active cyber attack containment', viewBox:'0 0 24 24', path:'M13 10V3L4 14h7v7l9-11h-7z' },
    { name: 'Corporate Fraud Investigation',   desc: 'Vendor fraud, procurement irregularities and internal financial misconduct investigation', viewBox:'0 0 24 24', path:'M21 21l-4.35-4.35M11 19a8 8 0 100-16 8 8 0 000 16z' },
    { name: 'Insider Threat Investigation',    desc: 'Employee data theft, IP exfiltration and unauthorized access forensic investigation', viewBox:'0 0 24 24', path:'M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z' },
    { name: 'Forensic Audit',                  desc: 'Court-grade financial forensics, document analysis and fraud risk assessment', viewBox:'0 0 24 24', path:'M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8zm-1 0v6h6M8 13h8M8 17h5' },
    { name: 'Security Monitoring',             desc: 'SIEM implementation, threat detection, 24×7 SOC operations and log management', viewBox:'0 0 24 24', path:'M9 3H5a2 2 0 00-2 2v4m6-6h10a2 2 0 012 2v4M9 3v18m0 0h10a2 2 0 002-2V9' },
    { name: 'Digital Forensic Audit',          desc: 'IT control review, data integrity audit and compliance-driven forensic evaluation', viewBox:'0 0 24 24', path:'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z' },
    { name: 'Cyber Risk Assessment',           desc: 'Enterprise cyber risk identification, scoring and mitigation roadmap development', viewBox:'0 0 24 24', path:'M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z' },
    { name: 'GRC & Compliance Consulting',     desc: 'Governance, risk and compliance frameworks, regulatory advisory and audit readiness', viewBox:'0 0 24 24', path:'M3 6h18M3 12h18M3 18h18' },
    { name: 'Enterprise Risk Management',      desc: 'ERM strategy, business continuity planning and third-party risk assessment', viewBox:'0 0 24 24', path:'M18 20V10M12 20V4M6 20v-6' },
    { name: 'Security Awareness Training',     desc: 'Phishing simulations, employee cyber training and security culture programs', viewBox:'0 0 24 24', path:'M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253' },
    { name: 'Third-Party Risk Assessment',     desc: 'Vendor security evaluation, supply chain risk analysis and due diligence reporting', viewBox:'0 0 24 24', path:'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0' },
  ];
}
