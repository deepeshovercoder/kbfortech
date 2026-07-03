import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-benefits',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './benefits.component.html',
  styleUrl: './benefits.component.scss',
})
export class BenefitsComponent {
  benefits = [
    {
      title: 'Absolute Confidentiality',
      desc: 'Every engagement is protected by strict NDA protocols, secure evidence handling and complete client privacy — without exception.',
      color: 'cyan',
      viewBox: '0 0 24 24',
      path: 'M3 11l19-9-9 19-2-8-8-2z',
    },
    {
      title: 'Rapid Incident Response',
      desc: '24×7 response team minimizes business disruption and preserves critical digital evidence before it degrades or is lost.',
      color: 'amber',
      viewBox: '0 0 24 24',
      path: 'M13 10V3L4 14h7v7l9-11h-7z',
    },
    {
      title: 'Court-Admissible Evidence',
      desc: 'ISO/IEC 27037 compliant collection and chain-of-custody documentation — findings accepted in any Indian court of law.',
      color: 'green',
      viewBox: '0 0 24 24',
      path: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z',
    },
    {
      title: 'Actionable Intelligence',
      desc: 'Beyond raw findings — you receive clear intelligence, root cause analysis and specific recommendations to act on immediately.',
      color: 'cyan',
      viewBox: '0 0 24 24',
      path: 'M18 20V10M12 20V4M6 20v-6',
    },
    {
      title: 'Reduced Cyber Risk',
      desc: 'Identify vulnerabilities, close security gaps and strengthen organizational resilience against future breaches and fraud.',
      color: 'amber',
      viewBox: '0 0 24 24',
      path: 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z',
    },
    {
      title: 'End-to-End Support',
      desc: 'From initial assessment and evidence acquisition to forensic reporting, expert witness and post-incident remediation — we stay with you.',
      color: 'green',
      viewBox: '0 0 24 24',
      path: 'M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2M9 11a4 4 0 100-8 4 4 0 000 8zm8 4v6m3-3h-6',
    },
  ];
}
