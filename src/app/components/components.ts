import { Component } from '@angular/core';
import { Navbar} from '../navbar/navbar';
import { Intro } from '../intro/intro';
import { Courses } from '../courses/courses';
import { Footer } from '../footer/footer';


@Component({
  selector: 'app-components',
  standalone: true,
  imports: [Navbar, Intro, Courses, Footer],
  templateUrl: './components.html',
  styleUrls: ['./components.css']
})
export class Components {

}
