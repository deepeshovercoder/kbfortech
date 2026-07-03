import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-faq',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './faq.component.html',
  styleUrl: './faq.component.scss',
})
export class FaqComponent {

  openedIndex = 0;

  faqs = [
    {
      question: 'Is digital evidence collected by KB ForTech admissible in Indian courts?',
      answer: 'Yes. All our evidence acquisition and forensic examination follows ISO/IEC 27037 standards with a documented chain of custody. Our findings and forensic reports have been accepted in courts across India and are prepared to withstand legal scrutiny.',
    },
    {
      question: 'Which law enforcement agencies is KB ForTech empanelled with?',
      answer: 'KB ForTech is empanelled with the Central Bureau of Investigation (CBI), Income Tax Department (ITD), Enforcement Directorate (ED), Directorate of Revenue Intelligence (DRI), GST Authorities, Indian Police and other central and state government bodies.',
    },
    {
      question: 'Can you recover data from physically damaged or formatted drives?',
      answer: 'Yes. We recover data from physically damaged HDDs, SSDs, RAID arrays, NAS, CCTV/DVR systems, mobile devices, USB drives and formatted or corrupted storage media. Our clean-room facility and advanced imaging tools enable recovery even in severe damage scenarios.',
    },
    {
      question: 'What types of cyber fraud and crimes do you investigate?',
      answer: 'We investigate business email compromise (BEC), online financial fraud, ransomware attacks, insider threats, social media fraud, cryptocurrency crimes, phishing, data theft, corporate espionage, revenue leakage, and other cyber incidents — with full OSINT and CDR/IPDR analysis support.',
    },
    {
      question: 'How quickly can your team respond to a cyber incident?',
      answer: 'Our 24×7 incident response team can be mobilized immediately for urgent cases. Rapid response is critical — it helps preserve volatile evidence, contain the breach and minimize business disruption. Contact us any time and we will assess your situation within the hour.',
    },
    {
      question: 'Do you provide expert witness and court testimony services?',
      answer: 'Yes. Our certified forensic experts provide expert witness testimony in civil, criminal and arbitration proceedings. We prepare court-ready forensic reports and can appear before any court, tribunal or regulatory authority across India.',
    },
    {
      question: 'How is client confidentiality maintained during an investigation?',
      answer: 'Every engagement is governed by a strict NDA. Evidence is handled using secure, write-blocked forensic procedures. All case data is stored in encrypted, access-controlled environments. Only assigned team members have visibility — with zero external disclosure at any stage.',
    },
    {
      question: 'What is the difference between Digital Forensics and Data Recovery?',
      answer: 'Data Recovery focuses on retrieving lost, deleted or corrupted data from damaged or failed storage media. Digital Forensics is a broader investigative discipline that acquires, preserves, analyzes and reports on digital evidence for legal or investigative purposes — including recovering data while maintaining its evidentiary integrity.',
    },
  ];

  toggle(index: number): void {
    this.openedIndex = this.openedIndex === index ? -1 : index;
  }
}
