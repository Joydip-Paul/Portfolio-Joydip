import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { SITE } from './site.config';

export interface ContactPayload { name: string; email: string; message: string; }

/**
 * Sends the contact form to your inbox through FormSubmit (https://formsubmit.co).
 * The first submission triggers a one-time activation email to SITE.email.
 */
@Injectable({ providedIn: 'root' })
export class ContactService {
  private readonly http = inject(HttpClient);
  private readonly endpoint = `https://formsubmit.co/ajax/${SITE.contact.endpointId}`;

  send(p: ContactPayload): Observable<boolean> {
    return this.http
      .post<{ success: string | boolean; message?: string }>(
        this.endpoint,
        {
          name: p.name,
          email: p.email,
          message: p.message,
          _replyto: p.email,
          _subject: `New portfolio message from ${p.name}`,
          _template: 'table',
          _captcha: 'false',
        },
        { headers: { Accept: 'application/json' } },
      )
      .pipe(map((r) => String(r.success) === 'true'));
  }
}
