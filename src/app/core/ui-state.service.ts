import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class UiState {
  /** true once the boot loader has finished counting */
  readonly loaded = signal(false);
  /** true once the loader has faded out and can be removed from the DOM */
  readonly loaderGone = signal(false);
}
