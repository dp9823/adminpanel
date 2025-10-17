import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './register.html',
  styleUrls: ['./register.scss']
})
export class Register {
  passwordPattern = '^(?=.*[A-Z])(?=.*\\d)(?=.*[!@#$%^&*()_+\\-={}\\[\\]:;"\'<>,.?/]).{8,}$';
  confirmPasswordPattern = this.passwordPattern;
  age = 0;
  showPassword = false;
  showConfirmPassword = false;
  togglePassword() { this.showPassword = !this.showPassword; }
  constructor(private router: Router) { }

  calculateAge(form: any) {
    const birthdate = form.value.birthdate;
    if (birthdate) {
      const today = new Date();
      const birthDateObj = new Date(birthdate);
      let age = today.getFullYear() - birthDateObj.getFullYear();
      const monthDiff = today.getMonth() - birthDateObj.getMonth();
      if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDateObj.getDate())) {
        age--;
      }
      this.age = age;
      if (form.controls['age']) {
        form.controls['age'].setValue(age);
      }
    }
  }

  onNumberInput(event: any) {
    const input = event.target as HTMLInputElement;
    input.value = input.value.replace(/[^0-9]/g, '');
  }

  onRegister(form: any) {
    if (!form.valid) {
      alert('Please fill out the form correctly.');
      return;
    }

    const { name, gender, birthdate, age, email, password, confirmPassword, address, city, number } = form.value;

    if (password !== confirmPassword) {
      alert('Passwords do not match!');
      return;
    }

    const userData = {
      name, gender, birthdate, age, email, password, address, city, number
    };

    const users = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
    users.push(userData);
    localStorage.setItem('registeredUsers', JSON.stringify(users));

    alert('Registration successful!');
    this.router.navigate(['/login']);

    form.resetForm();
    this.age = 0;
  }
}
