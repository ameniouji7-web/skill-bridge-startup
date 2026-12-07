
import { Component, HostListener } from '@angular/core';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css'
})
export class Navbar {
  menuOpen = false;
  isVisible = true;
  isScrolled = false;

  activeSection = 'home';

  private lastScrollY = 0;

  @HostListener('window:scroll')
  onWindowScroll(): void {
    const currentScrollY = window.scrollY;

    this.isScrolled = currentScrollY > 30;

    if (currentScrollY <= 30) {
      this.isVisible = true;
    } else if (currentScrollY < this.lastScrollY) {
      this.isVisible = true;
    } else if (currentScrollY > this.lastScrollY) {
      this.isVisible = false;
      this.menuOpen = false;
    }

    this.lastScrollY = currentScrollY;
  }

  setActive(section: string): void {
    this.activeSection = section;
  }

  toggleMenu(): void {
    this.menuOpen = !this.menuOpen;
  }

  closeMenu(): void {
    this.menuOpen = false;
  }
}
