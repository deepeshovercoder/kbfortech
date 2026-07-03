import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-industries-clients',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './industries-clients.component.html',
  styleUrl: './industries-clients.component.scss',
})
export class IndustriesClientsComponent {

  industries = [
    {
      title: 'Law Enforcement',
      desc: 'Digital evidence acquisition, cyber crime investigation and OSINT for police and central agencies.',
      color: 'cyan',
      viewBox: '0 0 24 24',
      path: 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z',
    },
    {
      title: 'Banking & Finance',
      desc: 'Financial forensics, fraud investigation, transaction analysis and regulatory compliance.',
      color: 'amber',
      viewBox: '0 0 24 24',
      path: 'M3 21h18M3 10h18M5 6l7-3 7 3M4 10v11M20 10v11M8 14v3M12 14v3M16 14v3',
    },
    {
      title: 'Corporate Enterprises',
      desc: 'Insider threat investigation, vendor fraud, forensic audits and cyber security assessments.',
      color: 'green',
      viewBox: '0 0 24 24',
      path: 'M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z M9 22V12h6v10',
    },
    {
      title: 'Legal Professionals',
      desc: 'Court-admissible evidence, expert witness testimony and e-discovery support for litigation.',
      color: 'cyan',
      viewBox: '0 0 24 24',
      path: 'M12 1v22M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6',
    },
    {
      title: 'Government Bodies',
      desc: 'Intelligence gathering, classified data investigation and national security forensics.',
      color: 'amber',
      viewBox: '0 0 24 24',
      path: 'M2 20h20M4 20V10M20 20V10M10 20V14h4v6M12 10V4M2 10h20M6 10V6m12 4V6',
    },
    {
      title: 'Healthcare',
      desc: 'Incident response, ransomware investigation and patient data protection compliance.',
      color: 'green',
      viewBox: '0 0 24 24',
      path: 'M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 010-5 2.5 2.5 0 010 5z',
    },
    {
      title: 'Technology Companies',
      desc: 'Cloud forensics, server investigation, malware analysis and vulnerability assessment.',
      color: 'cyan',
      viewBox: '0 0 24 24',
      path: 'M9 3H5a2 2 0 00-2 2v4m6-6h10a2 2 0 012 2v4M9 3v18m0 0h10a2 2 0 002-2V9M9 21H5a2 2 0 01-2-2V9m0 0h18',
    },
    {
      title: 'SMEs & Individuals',
      desc: 'Data recovery, personal device forensics and cyber fraud support for individuals and small businesses.',
      color: 'amber',
      viewBox: '0 0 24 24',
      path: 'M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2M12 11a4 4 0 100-8 4 4 0 000 8z',
    },
  ];

  clients = [
    {
      name: 'Central Bureau of Investigation',
      abbr: 'CBI',
      color: 'cyan',
      viewBox: '0 0 24 24',
      logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a7/Cbi_logo.svg/330px-Cbi_logo.svg.png',
    },
    {
      name: 'Enforcement Directorate',
      abbr: 'ED',
      color: 'amber',
      viewBox: '0 0 24 24',
      logo: 'https://upload.wikimedia.org/wikipedia/en/thumb/e/ed/Enforcement_Directorate.svg/960px-Enforcement_Directorate.svg.png',
    },
    {
      name: 'Directorate of Revenue Intelligence',
      abbr: 'DRI',
      color: 'green',
      viewBox: '0 0 24 24',
      logo: 'https://upload.wikimedia.org/wikipedia/commons/c/c7/Directorate_of_Revenue_Intelligence_Logo.png',
    },
    {
      name: 'Income Tax Department',
      abbr: 'ITD',
      color: 'cyan',
      viewBox: '0 0 24 24',
      logo: 'https://upload.wikimedia.org/wikipedia/commons/1/13/Logo_of_Income_Tax_Department_India.png',
    },
    {
      name: 'GST Authorities',
      abbr: 'GST',
      color: 'amber',
      viewBox: '0 0 24 24',
      logo: 'https://upload.wikimedia.org/wikipedia/commons/1/13/Logo_of_Income_Tax_Department_India.png',
    },
    {
      name: 'Indian Police',
      abbr: 'Police',
      color: 'green',
      viewBox: '0 0 24 24',
      logo: 'https://upload.wikimedia.org/wikipedia/en/thumb/e/ed/Enforcement_Directorate.svg/960px-Enforcement_Directorate.svg.png',
    },
    {
      name: 'Government of India',
      abbr: 'Govt. of India',
      color: 'cyan',
      viewBox: '0 0 24 24',
      logo: 'https://upload.wikimedia.org/wikipedia/commons/b/b4/Emblem_of_India_with_transparent_background.png',
    },
    {
      name: 'BDO India',
      abbr: 'BDO',
      color: 'amber',
      viewBox: '0 0 24 24',
      logo: 'https://w7.pngwing.com/pngs/673/484/png-transparent-bdo-canada-llp-bdo-global-limited-liability-partnership-bdo-usa-llp-business-make-up-logo-text-trademark-logo.png',
    },
  ];
}
