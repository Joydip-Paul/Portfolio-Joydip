import { Component, DestroyRef, afterNextRender, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import Lenis from 'lenis';
import { Scene } from './layout/scene/scene';
import { Loader } from './layout/loader/loader';
import { Cursor } from './layout/cursor/cursor';
import { Nav } from './layout/nav/nav';
import { UiState } from './core/ui-state.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Scene, Loader, Cursor, Nav],
  template: `
    <app-scene />
    <div class="vignette" aria-hidden="true"></div>
    <div class="grid" aria-hidden="true"></div>
    @if (!ui.loaderGone()) { <app-loader /> }
    <app-cursor />
    <app-nav />
    <main><router-outlet /></main>
  `,
  styles: `
    :host { display: block; }
    .vignette, .grid { position: fixed; inset: 0; z-index: 1; pointer-events: none; }
    .vignette { background: radial-gradient(ellipse at 50% 40%, transparent 40%, rgba(7, 8, 10, 0.85) 100%); }
    .grid {
      opacity: 0.07;
      background-image: linear-gradient(var(--ink) 1px, transparent 1px), linear-gradient(90deg, var(--ink) 1px, transparent 1px);
      background-size: 80px 80px;
      mask-image: radial-gradient(ellipse at center, #000 20%, transparent 75%);
    }
    main { position: relative; z-index: 2; }
  `,
})
export class App {
  protected readonly ui = inject(UiState);
  private readonly destroy = inject(DestroyRef);

  constructor() {
    afterNextRender(() => {
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const lenis = new Lenis({ autoRaf: true, anchors: { offset: -40 }, lerp: 0.1 });
      this.destroy.onDestroy(() => lenis.destroy());
    });
  }
}
