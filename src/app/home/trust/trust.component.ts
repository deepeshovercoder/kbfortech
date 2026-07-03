import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-trust',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './trust.component.html',
  styleUrl: './trust.component.scss',
})
export class TrustComponent {

  stats = [
    { number: '500+', label: 'Cases Resolved' },
    { number: '99%',    label: 'Client Satisfaction' },
    { number: '24×7',   label: 'Emergency Support' },
    { number: '100%',   label: 'Confidential Handling' },
  ];

  testimonials = [
    {
      industry: 'Financial Institution',
      author: 'Head of Risk Management',
      text: 'The investigation was handled with exceptional professionalism. The forensic findings helped us resolve a critical cyber fraud incident quickly and with full legal defensibility.',
    },
    {
      industry: 'Corporate Enterprise',
      author: 'Chief Information Security Officer',
      text: 'Their forensic team maintained complete confidentiality while delivering court-ready digital evidence that proved invaluable during our internal fraud investigation.',
    },
    {
      industry: 'Legal Advisory Firm',
      author: 'Senior Legal Counsel',
      text: 'Highly structured reporting, legally defensible evidence preservation and timely expert witness support — exactly what was needed throughout the litigation process.',
    },
  ];

  clients = [
    {
      name: 'Central Bureau of Investigation',
      abbr: 'CBI',
      color: 'cyan',
      viewBox: '0 0 24 24',
      path: 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z',
    },
    {
      name: 'Enforcement Directorate',
      abbr: 'ED',
      color: 'amber',
      viewBox: '0 0 24 24',
      path: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z',
    },
    {
      name: 'Directorate of Revenue Intelligence',
      abbr: 'DRI',
      color: 'cyan',
      viewBox: '0 0 24 24',
      path: 'M21 21l-4.35-4.35M11 19a8 8 0 100-16 8 8 0 000 16z',
    },
    {
      name: 'Income Tax Department',
      abbr: 'ITD',
      color: 'green',
      viewBox: '0 0 24 24',
      path: 'M3 21h18M3 10h18M5 6l7-3 7 3M4 10v11M20 10v11M8 14v3M12 14v3M16 14v3',
    },
    {
      name: 'GST Authorities',
      abbr: 'GST',
      color: 'amber',
      viewBox: '0 0 24 24',
      path: 'M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8zm-1 0v6h6M8 13h8M8 17h5',
    },
    {
      name: 'Indian Police',
      abbr: 'POLICE',
      color: 'cyan',
      viewBox: '0 0 24 24',
      path: 'M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z',
    },
    {
      name: 'BDO India',
      abbr: 'BDO',
      color: 'green',
      viewBox: '0 0 24 24',
      path: 'M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z M9 22V12h6v10',
    },
  ];
}
