
import { Component } from '@angular/core';
import { Navbar } from './components/navbar/navbar';
import { Hero } from './sections/hero/hero';
import { About } from './sections/about/about';
import { Solution } from './sections/solution/solution';
import { Journey } from './sections/journey/journey';
import { Team } from './sections/team/team';
import { Contact } from './sections/contact/contact';
import { Footer } from './components/footer/footer';


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Navbar, Hero, About, Solution, Journey, Team, Contact, Footer],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

}
