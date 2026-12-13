import { Component, DestroyRef, inject, signal } from '@angular/core';
import { SITE } from '../../core/site.config';

@Component({
  selector: 'app-nav',
  templateUrl: './nav.html',
  styleUrl: './nav.scss',
})
export class Nav {
  protected readonly links = [
    { n: '01', label: 'About', href: '#about' },
    { n: '02', label: 'Work', href: '#work' },
    { n: '03', label: 'Stack', href: '#stack' },
    { n: '04', label: 'Writing', href: '#writing' },
    { n: '05', label: 'Contact', href: '#contact' },
  ];
  protected readonly time = signal(this.now());

  constructor() {
    const id = setInterval(() => this.time.set(this.now()), 1000);
    inject(DestroyRef).onDestroy(() => clearInterval(id));
  }

  private now(): string {
    return new Date().toLocaleTimeString('en-GB', { timeZone: SITE.timeZone, hour12: false });
  }
}
