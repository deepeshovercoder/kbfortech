import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-leadership-expertise',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './leadership-expertise.component.html',
  styleUrl: './leadership-expertise.component.scss',
})
export class LeadershipExpertiseComponent {

  leaders = [
    {
      title: 'Government Project Experience',
      desc: 'Our professionals have successfully supported investigations involving CBI, Enforcement Directorate (ED), DRI, GST Authorities, Income Tax Department and various Law Enforcement Agencies.',
      color: 'amber',
      viewBox: '0 0 24 24',
      path: 'M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z M9 22V12h6v10',
    },
    {
      title: 'Legal & Court Expertise',
      desc: 'Every investigation follows internationally accepted forensic methodologies, ensuring evidence remains admissible and defensible before courts and regulatory authorities.',
      color: 'green',
      viewBox: '0 0 24 24',
      path: 'M12 1v22M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6',
    },
  ];
}
