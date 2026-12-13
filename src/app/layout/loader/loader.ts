import { Component, afterNextRender, computed, inject, signal } from '@angular/core';
import { UiState } from '../../core/ui-state.service';

@Component({
  selector: 'app-loader',
  template: `
    <div class="lines meta">
      <span>JD.SYS // INITIALIZING INTERFACE</span>
      <span>LOADING SHADERS · SYLHET NODE 24.89°N</span>
    </div>
    <div class="row">
      <div class="pct">{{ label() }}</div>
      <div class="accent meta">%</div>
    </div>
    <div class="bar"><div [style.width.%]="pct()"></div></div>
  `,
  host: { '[class.out]': 'ui.loaded()', role: 'progressbar', '[attr.aria-valuenow]': 'pct()' },
  styles: `
    :host {
      position: fixed; inset: 0; z-index: 100; background: var(--bg);
      display: flex; flex-direction: column; justify-content: flex-end; padding: 40px;
      transition: opacity 0.8s cubic-bezier(0.7, 0, 0.2, 1);
    }
    :host(.out) { opacity: 0; pointer-events: none; }
    .lines { display: flex; flex-direction: column; gap: 6px; }
    .row { display: flex; align-items: flex-end; justify-content: space-between; margin-top: 24px; }
    .pct { font-size: clamp(80px, 18vw, 260px); font-weight: 700; letter-spacing: -0.06em; line-height: 0.8; }
    .bar { height: 1px; background: var(--line); margin-top: 24px; div { height: 1px; background: var(--accent); } }
  `,
})
export class Loader {
  protected readonly ui = inject(UiState);
  protected readonly pct = signal(0);
  protected readonly label = computed(() => String(this.pct()).padStart(3, '0'));

  constructor() {
    afterNextRender(() => {
      const t0 = performance.now();
      const tick = (now: number) => {
        const p = Math.min(1, (now - t0) / 1600);
        this.pct.set(Math.round((1 - Math.pow(1 - p, 3)) * 100));
        if (p < 1) return void requestAnimationFrame(tick);
        setTimeout(() => this.ui.loaded.set(true), 250);
        setTimeout(() => this.ui.loaderGone.set(true), 1100);
      };
      requestAnimationFrame(tick);
    });
  }
}
