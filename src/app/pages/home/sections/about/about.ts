import { Component } from '@angular/core';
import { Reveal } from '../../../../core/reveal.directive';

@Component({
  selector: 'app-about',
  imports: [Reveal],
  templateUrl: './about.html',
  styleUrl: './about.scss',
})
export class About {
  protected readonly facts = [
    { k: 'Role', v: 'Senior Web Developer', s: 'Team Lead @ yotech.ltd' },
    { k: 'Education', v: 'B.Sc. in Computer Science', s: 'Lifetime learner' },
    { k: 'Off-screen', v: 'Painting & sketching', s: '— the analog side' },
  ];
}
