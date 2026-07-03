import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-technologies',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './technologies.component.html',
  styleUrl: './technologies.component.scss',
})
export class TechnologiesComponent {
  categories = [
    {
      title: 'Digital Forensics',
      color: 'cyan',
      viewBox: '0 0 24 24',
      path: 'M21 21l-4.35-4.35M11 19a8 8 0 100-16 8 8 0 000 16z',
      tools: ['EnCase', 'FTK', 'Autopsy', 'Magnet AXIOM', 'Cellebrite', 'X-Ways Forensics'],
    },
    {
      title: 'Cyber Investigation & OSINT',
      color: 'amber',
      viewBox: '0 0 24 24',
      path: 'M3 11l19-9-9 19-2-8-8-2z',
      tools: ['Maltego', 'Shodan', 'OSINT Framework', 'SpiderFoot', 'theHarvester', 'Social Links'],
    },
    {
      title: 'Cyber Security & VAPT',
      color: 'green',
      viewBox: '0 0 24 24',
      path: 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z',
      tools: ['Burp Suite', 'Nmap', 'Wireshark', 'Metasploit', 'Nessus', 'OWASP ZAP'],
    },
    {
      title: 'Data Recovery',
      color: 'cyan',
      viewBox: '0 0 24 24',
      path: 'M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4m10-12v12m-5-5l5 5 5-5',
      tools: ['R-Studio', 'Disk Drill', 'GetDataBack', 'RAID Reconstruction', 'File Carving', 'MobilEdit'],
    },
  ];
}
