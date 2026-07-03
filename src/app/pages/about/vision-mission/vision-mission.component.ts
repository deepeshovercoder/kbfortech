import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-vision-mission',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './vision-mission.component.html',
  styleUrl: './vision-mission.component.scss',
})
export class VisionMissionComponent {
  values = [
    'Integrity',
    'Confidentiality',
    'Precision',
    'Accountability',
    'Innovation',
    'Justice',
  ];
}
