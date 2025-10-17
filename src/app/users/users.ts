import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
@Component({ 
    selector: 'app-users', 
    imports: [CommonModule], 
    templateUrl: './users.html', 
    styleUrl: './users.scss' 
}) 
export class Users {
    users: any[] = [];

  ngOnInit() {
    const storedUsers = localStorage.getItem('registeredUsers');
    this.users = storedUsers ? JSON.parse(storedUsers) : [];
  }

  deleteUser(index: number) {
    if (confirm('Are you sure you want to delete this user?')) {
      this.users.splice(index, 1);
      localStorage.setItem('registeredUsers', JSON.stringify(this.users));
    }
  }
}