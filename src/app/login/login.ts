import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-login',
  templateUrl: './login.html',
  standalone: true,
  imports: [FormsModule], 
})
export class LoginComponent {
  username = '';
  email = '';
  password = '';

  constructor(private router: Router) {}

  onLogin() {
    const registeredUser = localStorage.getItem('registeredUser');

    if (registeredUser) {
      const user = JSON.parse(registeredUser);

      // check credentials
      if (this.username === user.username && this.password === user.password) {
        alert("Login Successful!");
        localStorage.setItem('isLoggedIn', 'true');
        this.router.navigate(['/home']);
      } else {
        alert("Invalid username or password");
      }
    } else {
      alert("No registered user found. Please register first.");
      this.router.navigate(['/register']);
    }
  }

  skipLogin() {
    localStorage.setItem('isLoggedIn', 'false');
    this.router.navigate(['/home']);
  }
}
