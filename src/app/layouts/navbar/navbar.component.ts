// navbar.component.ts
import {
  Component,
  OnInit,
  OnDestroy,
  HostListener,
  ElementRef,
  ViewChild,
  Renderer2,
  PLATFORM_ID, Inject
} from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss',
})
export class NavbarComponent implements OnInit, OnDestroy {

  @ViewChild('navbarEl') navbarEl!: ElementRef<HTMLElement>;

  // ── State
  mobileMenuOpen = false;
  dropdownOpen   = false;
  isScrolled     = false;
  isHidden       = false;

  // ── Scroll tracking
  private lastScrollY   = 0;
  private scrollThresh  = 60;   // px before "scrolled" style kicks in
  private hideThresh    = 300;  // px before auto-hide on scroll down
  private dropdownTimer?: ReturnType<typeof setTimeout>;

  // ── Body scroll lock
  private unlockBody?: () => void;

  constructor(private renderer: Renderer2, @Inject(PLATFORM_ID) private platformId: Object) {}

  ngOnInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      this.lastScrollY = window.scrollY;
    }
  }

  ngOnDestroy(): void {
    this.unlockBody?.();
    clearTimeout(this.dropdownTimer);
  }

  // ─────────────────────────────────────────
  // SCROLL BEHAVIOUR
  // ─────────────────────────────────────────
  @HostListener('window:scroll', [])
  onWindowScroll(): void {
    const currentY = window.scrollY;

    // Scrolled style
    this.isScrolled = currentY > this.scrollThresh;

    // Hide on scroll down (past threshold), reveal on scroll up
    if (currentY > this.hideThresh) {
      this.isHidden = currentY > this.lastScrollY + 5;
    } else {
      this.isHidden = false;
    }

    // Close dropdown on scroll
    if (this.dropdownOpen) {
      this.closeDropdown();
    }

    this.lastScrollY = currentY;
  }

  // ─────────────────────────────────────────
  // ESCAPE KEY
  // ─────────────────────────────────────────
  @HostListener('document:keydown.escape')
  onEscape(): void {
    this.closeAll();
  }

  // ─────────────────────────────────────────
  // MOBILE MENU
  // ─────────────────────────────────────────
  toggleMobileMenu(): void {
    this.mobileMenuOpen = !this.mobileMenuOpen;
    this.dropdownOpen   = false;

    if (this.mobileMenuOpen) {
      this.lockBodyScroll();
    } else {
      this.unlockBody?.();
    }
  }

  // ─────────────────────────────────────────
  // SERVICES DROPDOWN
  // ─────────────────────────────────────────
  openDropdown(): void {
    clearTimeout(this.dropdownTimer);
    this.dropdownOpen = true;
  }

  closeDropdown(): void {
    // Small delay so moving mouse from link to panel doesn't flicker
    this.dropdownTimer = setTimeout(() => {
      this.dropdownOpen = false;
    }, 120);
  }

  // ─────────────────────────────────────────
  // NAV LINK HOVER (micro-tag reveal)
  // ─────────────────────────────────────────
  onLinkHover(event: MouseEvent): void {
    // Can add any extra JS-driven effects here
  }

  onLinkLeave(event: MouseEvent): void {
    // Cleanup if needed
  }

  // ─────────────────────────────────────────
  // CLOSE ALL
  // ─────────────────────────────────────────
  closeAll(): void {
    this.mobileMenuOpen = false;
    this.dropdownOpen   = false;
    this.unlockBody?.();
  }

  // ─────────────────────────────────────────
  // BODY SCROLL LOCK
  // ─────────────────────────────────────────
  private lockBodyScroll(): void {
    const scrollY = window.scrollY;
    this.renderer.setStyle(document.body, 'overflow', 'hidden');
    this.renderer.setStyle(document.body, 'position', 'fixed');
    this.renderer.setStyle(document.body, 'top', `-${scrollY}px`);
    this.renderer.setStyle(document.body, 'width', '100%');

    this.unlockBody = () => {
      this.renderer.removeStyle(document.body, 'overflow');
      this.renderer.removeStyle(document.body, 'position');
      this.renderer.removeStyle(document.body, 'top');
      this.renderer.removeStyle(document.body, 'width');
      window.scrollTo(0, scrollY);
      this.unlockBody = undefined;
    };
  }
}
