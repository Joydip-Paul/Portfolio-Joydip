import { Directive, ElementRef, afterNextRender, inject, input, DestroyRef } from '@angular/core';

/** Adds .is-in when the element scrolls into view. Base styles live in styles.scss (.reveal). */
@Directive({ selector: '[appReveal]', host: { class: 'reveal' } })
export class Reveal {
  readonly appReveal = input<number | ''>('');
  private readonly el = inject<ElementRef<HTMLElement>>(ElementRef);

  constructor() {
    const destroy = inject(DestroyRef);
    afterNextRender(() => {
      const node = this.el.nativeElement;
      const delay = Number(this.appReveal()) || 0;
      if (delay) node.style.transitionDelay = delay + 's';
      const io = new IntersectionObserver(([e]) => {
        if (e?.isIntersecting) { node.classList.add('is-in'); io.disconnect(); }
      }, { threshold: 0.12 });
      io.observe(node);
      destroy.onDestroy(() => io.disconnect());
    });
  }
}
