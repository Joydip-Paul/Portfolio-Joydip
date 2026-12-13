import { Component } from '@angular/core';
import { Hero } from './sections/hero/hero';
import { About } from './sections/about/about';
import { Work } from './sections/work/work';
import { Stack } from './sections/stack/stack';
import { Writing } from './sections/writing/writing';
import { Contact } from './sections/contact/contact';

@Component({
  selector: 'app-home',
  imports: [Hero, About, Work, Stack, Writing, Contact],
  template: `
    <app-hero />
    <div class="marquee" aria-hidden="true">
      <div class="track">
        @for (_ of [0, 1]; track $index) {
          @for (t of tech; track t) { <span>{{ t }}</span><span class="accent">✦</span> }
        }
      </div>
    </div>
    <app-about />
    <app-work />
    <app-stack />
    <app-writing />
    <app-contact />
  `,
  styles: `
    .marquee {
      overflow: hidden; padding: 22px 0;
      border-block: 1px solid var(--line);
      background: rgba(7, 8, 10, 0.55); backdrop-filter: blur(8px);
    }
    .track {
      display: flex; gap: 48px; width: max-content; white-space: nowrap;
      font-size: clamp(28px, 3.4vw, 48px); font-weight: 600; letter-spacing: -0.03em;
      animation: marquee 28s linear infinite;
    }
  `,
})
export class Home {
  protected readonly tech = ['Angular', 'React', 'Next.js', 'TypeScript', 'Signals', 'NgRx', 'SCSS', 'Tailwind', 'Node'];
}
