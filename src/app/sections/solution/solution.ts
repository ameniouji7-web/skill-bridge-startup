
import { Component } from '@angular/core';
import { Reveal } from '../../shared/reveal';

@Component({
  selector: 'app-solution',
  standalone: true,
  imports: [Reveal],
  templateUrl: './solution.html',
  styleUrl: './solution.css'
})
export class Solution {}
