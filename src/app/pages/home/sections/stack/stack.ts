import { Component } from '@angular/core';
import { Reveal } from '../../../../core/reveal.directive';

@Component({
  selector: 'app-stack',
  imports: [Reveal],
  templateUrl: './stack.html',
  styleUrl: './stack.scss',
})
export class Stack {
  protected readonly chips = ['Progressive Web Apps', 'Single Page Apps', 'Responsive Systems', 'Motion & Interaction', 'Team Leadership'];
}
