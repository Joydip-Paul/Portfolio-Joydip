import { Component, DestroyRef, ElementRef, afterNextRender, inject, signal } from '@angular/core';
import { Pointer } from '../../core/pointer.service';

@Component({
  selector: 'app-cursor',
  template: '',
  host: { '[class.hot]': 'hot()', '[style.display]': "pointer.coarse ? 'none' : 'block'", 'aria-hidden': 'true' },
  styles: `
    :host {
      position: fixed; left: 0; top: 0; z-index: 60; pointer-events: none;
      width: 36px; height: 36px; margin: -18px 0 0 -18px; border-radius: 50%;
      border: 1px solid rgba(200, 255, 61, 0.7); mix-blend-mode: difference;
      transition: width 0.25s, height 0.25s, margin 0.25s, background 0.25s;
    }
    :host(.hot) { width: 72px; height: 72px; margin: -36px 0 0 -36px; background: rgba(200, 255, 61, 0.9); }
  `,
})
export class Cursor {
  protected readonly pointer = inject(Pointer);
  protected readonly hot = signal(false);
  private readonly el = inject<ElementRef<HTMLElement>>(ElementRef);

  constructor() {
    const destroy = inject(DestroyRef);
    afterNextRender(() => {
      if (this.pointer.coarse) return;
      let cx = this.pointer.x, cy = this.pointer.y, raf = 0;
      const loop = () => {
        cx += (this.pointer.x - cx) * 0.18;
        cy += (this.pointer.y - cy) * 0.18;
        this.el.nativeElement.style.transform = `translate(${cx}px, ${cy}px)`;
        raf = requestAnimationFrame(loop);
      };
      loop();
      const over = (e: PointerEvent) => this.hot.set(!!(e.target as Element)?.closest?.('a, button'));
      addEventListener('pointerover', over);
      destroy.onDestroy(() => { cancelAnimationFrame(raf); removeEventListener('pointerover', over); });
    });
  }
}
