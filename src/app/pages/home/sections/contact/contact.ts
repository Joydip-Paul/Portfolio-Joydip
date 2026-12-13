import { Component, computed, inject, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Reveal } from '../../../../core/reveal.directive';
import { ContactService } from '../../../../core/contact.service';
import { SITE } from '../../../../core/site.config';

type Status = 'idle' | 'sending' | 'sent' | 'error';

@Component({
  selector: 'app-contact',
  imports: [ReactiveFormsModule, Reveal],
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
})
export class Contact {
  protected readonly site = SITE;
  protected readonly year = new Date().getFullYear();
  protected readonly status = signal<Status>('idle');
  protected readonly submitted = signal(false);
  protected readonly sentTo = signal('');
  private readonly api = inject(ContactService);

  protected readonly form = inject(NonNullableFormBuilder).group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    message: ['', [Validators.required, Validators.minLength(10)]],
    website: [''], // honeypot — humans never see or fill this
  });

  protected readonly buttonLabel = computed(() =>
    ({ idle: 'Send message', sending: 'Transmitting…', sent: 'Sent ✓', error: 'Try again' })[this.status()],
  );

  protected invalid(name: 'name' | 'email' | 'message'): boolean {
    const c = this.form.controls[name];
    return c.invalid && (c.touched || this.submitted());
  }

  protected submit(): void {
    this.submitted.set(true);
    if (this.form.invalid || this.status() === 'sending') return;
    const { name, email, message, website } = this.form.getRawValue();
    if (website) { this.status.set('sent'); return; }

    this.status.set('sending');
    this.api.send({ name, email, message }).subscribe({
      next: (ok) => {
        if (!ok) return this.status.set('error');
        this.sentTo.set(name.split(' ')[0] ?? name);
        this.status.set('sent');
        this.form.reset();
        this.submitted.set(false);
        setTimeout(() => this.status() === 'sent' && this.status.set('idle'), 6000);
      },
      error: () => this.status.set('error'),
    });
  }
}
