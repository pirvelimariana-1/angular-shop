import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './register.html',
})
export class Register {

  username = '';
  password = '';

  constructor(private router: Router) {}

  register() {
    const user = {
      username: this.username,
      password: this.password
    };

    localStorage.setItem('user', JSON.stringify(user));

    alert('Registered successfully!');
    this.router.navigate(['/']);
  }
}