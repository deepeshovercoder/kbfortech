// hero.component.ts
import {
  Component,
  OnInit,
  OnDestroy,
  AfterViewInit,
  ElementRef,
  ViewChild,
  Renderer2,
  PLATFORM_ID, Inject
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { RouterLink } from '@angular/router';
import {
  trigger,
  transition,
  style,
  animate
} from '@angular/animations';


@Component({
  selector: 'app-hero',
  imports: [RouterLink],
  templateUrl: './hero.component.html',
  styleUrls: ['./hero.component.scss'],
  standalone: true,
  animations: [
    trigger('fadeInUp', [
      transition(':enter', [
        style({
          opacity: 0,
          transform: 'translateY(40px)'
        }),
        animate(
          '700ms ease',
          style({
            opacity: 1,
            transform: 'translateY(0)'
          })
        )
      ])
    ])
  ]
})
export class HeroComponent implements OnInit, AfterViewInit, OnDestroy {

  @ViewChild('typedText')       typedTextRef!: ElementRef<HTMLSpanElement>;
  @ViewChild('particlesContainer') particlesRef!: ElementRef<HTMLDivElement>;
  @ViewChild('heroSection')     heroRef!: ElementRef<HTMLElement>;
  @ViewChild('terminalBody')    terminalRef!: ElementRef<HTMLDivElement>;

  // ── Typed headline phrases
  private readonly phrases: string[] = [
    'Investigate.',
    'Recover.',
    'Secure.',
    'Uncover.',
    'Protect.',
  ];
  private phraseIndex   = 0;
  private charIndex     = 0;
  private isDeleting    = false;
  private typingTimer?: ReturnType<typeof setTimeout>;

  // ── Counter animation
  private counterObserver?: IntersectionObserver;

  // ── Particle cleanup refs
  private particles: HTMLElement[] = [];

  // ── Reduced motion preference
  private prefersReducedMotion = false;

  constructor(private renderer: Renderer2, @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  ngOnInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      this.prefersReducedMotion = window
        .matchMedia('(prefers-reduced-motion: reduce)')
        .matches;
    }
  }

  ngAfterViewInit(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }
    if (!this.prefersReducedMotion) {
      this.startTypingEffect();
      this.spawnParticles();
    } else {
      // Static fallback
      if (this.typedTextRef?.nativeElement) {
        this.typedTextRef.nativeElement.textContent = this.phrases[0];
      }
    }

    this.initCounterAnimation();
  }

  ngOnDestroy(): void {
    clearTimeout(this.typingTimer);
    this.counterObserver?.disconnect();
    this.particles.forEach(p => p.remove());
  }

  // ─────────────────────────────────────────
  // TYPING EFFECT
  // ─────────────────────────────────────────
  private startTypingEffect(): void {
    const el = this.typedTextRef?.nativeElement;
    if (!el) return;

    const currentPhrase = this.phrases[this.phraseIndex];
    const typeSpeed     = this.isDeleting ? 60  : 100;
    const pauseEnd      = 2000;
    const pauseStart    = 400;

    if (this.isDeleting) {
      this.charIndex--;
      el.textContent = currentPhrase.substring(0, this.charIndex);
    } else {
      this.charIndex++;
      el.textContent = currentPhrase.substring(0, this.charIndex);
    }

    let delay = typeSpeed;

    if (!this.isDeleting && this.charIndex === currentPhrase.length) {
      // Finished typing → pause then delete
      delay = pauseEnd;
      this.isDeleting = true;
    } else if (this.isDeleting && this.charIndex === 0) {
      // Finished deleting → next phrase
      this.isDeleting = false;
      this.phraseIndex = (this.phraseIndex + 1) % this.phrases.length;
      delay = pauseStart;
    }

    this.typingTimer = setTimeout(() => this.startTypingEffect(), delay);
  }

  // ─────────────────────────────────────────
  // PARTICLE NODES
  // ─────────────────────────────────────────
  private spawnParticles(): void {
    const container = this.particlesRef?.nativeElement;
    if (!container) return;

    const count = 18;

    for (let i = 0; i < count; i++) {
      const node = this.renderer.createElement('div') as HTMLElement;
      node.classList.add('particle-node');
      if (i % 3 === 0) node.classList.add('amber');

      // Random position
      node.style.left = `${Math.random() * 100}%`;
      node.style.top  = `${Math.random() * 100}%`;

      // Random size variation
      const size = 2 + Math.random() * 3;
      node.style.width  = `${size}px`;
      node.style.height = `${size}px`;

      // Random delay offset via CSS var
      node.style.setProperty('--delay', `${Math.random() * 6}s`);

      container.appendChild(node);
      this.particles.push(node);
    }
  }

  // ─────────────────────────────────────────
  // COUNTER ANIMATION (Intersection Observer)
  // ─────────────────────────────────────────
  private initCounterAnimation(): void {

    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    const statNumbers = document.querySelectorAll<HTMLElement>('.stat-card__number');

    if (!statNumbers.length) return;

    this.counterObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target as HTMLElement;
            const target = parseInt(el.getAttribute('data-target') || '0', 10);

            this.animateCounter(el, target);

            this.counterObserver?.unobserve(el);
          }
        });
      },
      {
        threshold: 0.3
      }
    );

    statNumbers.forEach((el) => this.counterObserver?.observe(el));

  }
  private animateCounter(el: HTMLElement, target: number): void {
    const duration = 1800;
    const start    = performance.now();

    const tick = (now: number): void => {
      const elapsed  = now - start;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const eased    = 1 - Math.pow(1 - progress, 3);
      const current  = Math.round(eased * target);
      el.textContent = current.toLocaleString();

      if (progress < 1) requestAnimationFrame(tick);
    };

    requestAnimationFrame(tick);
  }

}
