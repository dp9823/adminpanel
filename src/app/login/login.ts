import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule,CommonModule],
  templateUrl: './login.html',
  styleUrls: ['./login.scss']
})
  
export class Login {
    constructor(private router: Router) {}
    passwordPattern = '^(?=.*[A-Z])(?=.*\\d)(?=.*[!@#$%^&*()_+\\-={}\\[\\]:;"\'<>,.?/]).{8,}$';
    showPassword = false;
    showRegister = false;
    register() {
      this.router.navigate(['/register']);
    }
    getStoredCredentials() {
    const user = localStorage.getItem('user');
    if (user) {
      try {
        const { email, password } = JSON.parse(user);
        return { email, password };
      } catch {
        return null;
      }
    }
    return null;
  }

  onLogin(form: any) {
    if (form.valid) {
      const { email, password } = form.value;
      const users = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
      const user = users.find((u: any) => u.email === email && u.password === password);

      if (user) {
        localStorage.setItem('userDetails', JSON.stringify(user));
        this.router.navigate(['/home']);
      } else {
        alert('Invalid email or password!');
      }
    }
  }
}