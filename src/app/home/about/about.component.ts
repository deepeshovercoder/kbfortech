import { Component, AfterViewInit, OnDestroy, Inject, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss',
})
export class AboutComponent implements AfterViewInit, OnDestroy {

  private observer?: IntersectionObserver;

  chainEntries = [
    {
      name: 'Digital & Cyber Forensics',
      tag: 'FORENSICS',
      desc: 'Mobile, cloud, network, disk & server investigation',
      hash: 'SHA: a3f1c9...8d2e',
      icon: 'M21 21l-4.35-4.35M11 19a8 8 0 100-16 8 8 0 000 16z',
      color: 'cyan',
      last: false,
    },
    {
      name: 'Data Recovery',
      tag: 'RECOVERY',
      desc: 'HDD, SSD, RAID, CCTV/DVR, mobile & formatted drives',
      hash: 'SHA: b72fa1...3c91',
      icon: 'M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4m10-12v12m-5-5l5 5 5-5',
      color: 'amber',
      last: false,
    },
    {
      name: 'LEAs Support',
      tag: 'LAW ENFORCEMENT',
      desc: 'Evidence acquisition, seizure analysis & expert witness',
      hash: 'SHA: c18d3f...a40b',
      icon: 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z',
      color: 'cyan',
      last: false,
    },
    {
      name: 'OSINT & Intelligence',
      tag: 'INTELLIGENCE',
      desc: 'Link analysis, IPDR/CDR & open-source intelligence',
      hash: 'SHA: f51c9d...2e63',
      icon: 'M12 20h9M16.5 3.5a2.121 2.121 0 013 3L7 19l-4 1 1-4L16.5 3.5z',
      color: 'green',
      last: true,
    },
  ];

  differentiators = [
    {
      title: 'Court-Admissible Evidence',
      desc: 'ISO/IEC 27037 compliant — legally defensible in any Indian court',
      icon: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z',
    },
    {
      title: 'Empanelled with CBI & ITD',
      desc: 'Trusted by India\'s premier investigative & tax authorities',
      icon: 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z',
    },
    {
      title: '24×7 Incident Response',
      desc: 'Round-the-clock team for cyber incidents & data emergencies',
      icon: 'M13 10V3L4 14h7v7l9-11h-7z',
    },
    {
      title: 'PAN India Operations',
      desc: 'Field teams & labs across metros and tier-2 cities',
      icon: 'M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 010-5 2.5 2.5 0 010 5z',
    },
  ];

  stats = [
    { number: '500+', label: 'Cases Resolved' },
    { number: '98%',    label: 'Data Recovery Rate' },
    { number: '5+',    label: 'Years of Expertise' },
    { number: '24×7',   label: 'Incident Response' },
    { number: '500+',   label: 'LEA Cases Handled' },
  ];

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {}

  ngAfterViewInit(): void {
    if (!isPlatformBrowser(this.platformId)) return;
    this.initReveal();
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }

  private initReveal(): void {
    const targets = document.querySelectorAll(
      '.chain__entry, .about__content, .about__visual, .stat-item, .about__badge'
    );
    this.observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            (e.target as HTMLElement).classList.add('is-visible');
            this.observer?.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    targets.forEach((el) => this.observer?.observe(el));
  }
}
