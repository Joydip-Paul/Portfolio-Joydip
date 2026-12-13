import { Component, DestroyRef, ElementRef, afterNextRender, computed, inject, signal, viewChild } from '@angular/core';
import { Reveal } from '../../../../core/reveal.directive';
import { Pointer } from '../../../../core/pointer.service';
import { SITE } from '../../../../core/site.config';

@Component({
  selector: 'app-work',
  imports: [Reveal],
  templateUrl: './work.html',
  styleUrl: './work.scss',
})
export class Work {
  protected readonly projects = SITE.projects;
  protected readonly active = signal<number | null>(null);
  protected readonly current = computed(() => {
    const i = this.active();
    return i === null ? null : this.projects[i];
  });
  private readonly preview = viewChild<ElementRef<HTMLElement>>('preview');
  private readonly pointer = inject(Pointer);

  constructor() {
    const destroy = inject(DestroyRef);
    afterNextRender(() => {
      if (this.pointer.coarse) return;
      let cx = this.pointer.x, cy = this.pointer.y, raf = 0;
      const loop = () => {
        const { x, y } = this.pointer;
        cx += (x - cx) * 0.14;
        cy += (y - cy) * 0.14;
        const el = this.preview()?.nativeElement;
        if (el) el.style.transform = `translate(${cx + 30}px, ${cy - 130}px) rotate(${(x - cx) * 0.04}deg)`;
        raf = requestAnimationFrame(loop);
      };
      loop();
      destroy.onDestroy(() => cancelAnimationFrame(raf));
    });
  }

  protected pad(i: number): string {
    return '/' + String(i + 1).padStart(2, '0');
  }
}
