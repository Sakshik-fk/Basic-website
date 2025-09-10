import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-register',
  templateUrl: './register.html',
  standalone: true,
  imports: [FormsModule], 
})
export class RegisterComponent {
  username: string = '';
  email: string = '';
  password: string = '';

  constructor(private router: Router) {}

  onRegister() {
    if (!this.username || !this.email || !this.password) {
      alert('All fields are required.');
      return;
    }

    // WARNING: Do not store passwords in localStorage in real applications!
    localStorage.setItem('registeredUser', JSON.stringify({
      username: this.username,
      email: this.email,
      password: this.password
    }));

    alert('Registration successful! Please login.');

    // Reset form fields
    this.username = '';
    this.email = '';
    this.password = '';
    this.router.navigate(['/login']);
  }
}
