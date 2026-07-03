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
export class ServicesComponent {
  services = [
    {
      title: 'Digital & Cyber Forensics',
      description: 'Mobile, computer, cloud, network, server and disk forensic examination with court-admissible evidence and chain-of-custody reporting.',
      link: '/services',
      color: 'cyan',
      viewBox: '0 0 24 24',
      path: 'M21 21l-4.35-4.35M11 19a8 8 0 100-16 8 8 0 000 16z',
    },
    {
      title: 'Data Recovery',
      description: 'Recover deleted, formatted and corrupted data from HDDs, SSDs, RAID, NAS, CCTV/DVR, mobile devices and enterprise storage systems.',
      link: '/services',
      color: 'amber',
      viewBox: '0 0 24 24',
      path: 'M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4m10-12v12m-5-5l5 5 5-5',
    },
    {
      title: 'LEAs Support',
      description: 'End-to-end support for law enforcement — digital evidence acquisition, seizure analysis, OSINT, cryptocurrency investigation and expert witness.',
      link: '/leas-support',
      color: 'cyan',
      viewBox: '0 0 24 24',
      path: 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z',
    },
    {
      title: 'Forensic Audit',
      description: 'Financial forensics, vendor fraud examination, procurement fraud review, revenue leakage assessment and corporate fraud investigation.',
      link: '/services',
      color: 'amber',
      viewBox: '0 0 24 24',
      path: 'M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8zm-1 0v6h6M8 13h8M8 17h5',
    },
    {
      title: 'Cyber Security',
      description: 'VAPT, incident response, security monitoring, insider threat investigation, compliance consulting and enterprise cyber risk assessment.',
      link: '/services',
      color: 'green',
      viewBox: '0 0 24 24',
      path: 'M3 11l19-9-9 19-2-8-8-2z',
    },
    {
      title: 'Risk Management',
      description: 'Enterprise Risk Management, GRC consulting, business continuity planning, third-party risk assessment and regulatory compliance advisory.',
      link: '/services',
      color: 'green',
      viewBox: '0 0 24 24',
      path: 'M18 20V10M12 20V4M6 20v-6',
    },
  ];
}
