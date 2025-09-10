import { Component, signal } from '@angular/core';
import { Navbar } from './navbar/navbar';
import { Intro} from './intro/intro';
import { Courses } from './courses/courses';
import { Footer } from './footer/footer';

import { RouterOutlet } from '@angular/router';
import { Components } from './components/components';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, Components, Navbar, Intro, Courses, Footer, FormsModule],
  template: `<router-outlet></router-outlet>`,
  styleUrls: ['./app.css']
})
export class App {
  protected readonly title = signal('hello-world');
}
