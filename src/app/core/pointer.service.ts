import { Injectable } from '@angular/core';

/** Single global pointer listener shared by the cursor, scene and project preview. */
@Injectable({ providedIn: 'root' })
export class Pointer {
  x = typeof window !== 'undefined' ? innerWidth / 2 : 0;
  y = typeof window !== 'undefined' ? innerHeight / 2 : 0;
  readonly coarse = typeof window !== 'undefined' && matchMedia('(pointer: coarse)').matches;

  constructor() {
    if (typeof window === 'undefined') return;
    addEventListener('pointermove', (e) => { this.x = e.clientX; this.y = e.clientY; }, { passive: true });
  }
}
