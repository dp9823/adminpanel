import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.html',
  styleUrls: ['./home.scss']
})

export class Home {
  name = '';

  constructor(private router: Router) {
    const userDetails = localStorage.getItem('userDetails');
    if (userDetails) {
      try {
        const user = JSON.parse(userDetails);
        if (user.name && typeof user.name === 'string' && user.name.length > 0) {
          this.name = user.name;
        }
      } catch {
        this.name = '';
      }
    }
  }
}