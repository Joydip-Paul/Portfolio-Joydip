import { Component, inject } from '@angular/core';
import { UiState } from '../../../../core/ui-state.service';
import { SITE } from '../../../../core/site.config';

@Component({
  selector: 'app-hero',
  templateUrl: './hero.html',
  styleUrl: './hero.scss',
  host: { '[class.ready]': 'ui.loaded()' },
})
export class Hero {
  protected readonly ui = inject(UiState);
  protected readonly site = SITE;
}
