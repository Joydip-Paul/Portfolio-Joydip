import { Component } from '@angular/core';
import { Reveal } from '../../../../core/reveal.directive';
import { SITE } from '../../../../core/site.config';

@Component({
  selector: 'app-writing',
  imports: [Reveal],
  templateUrl: './writing.html',
  styleUrl: './writing.scss',
})
export class Writing {
  protected readonly articles = SITE.articles;
}
