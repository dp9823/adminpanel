import { Component, signal } from '@angular/core';
import { Router, RouterModule, RouterOutlet } from '@angular/router';
import { Header } from './common/header/header';
import { Footer } from './common/footer/footer';
import { Sidebar } from './sidebar/sidebar';
import { ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, Footer,RouterModule,Sidebar,ReactiveFormsModule],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('adminpanel');

  constructor(private router : Router){}
  isLoginPage() : boolean{
    return this.router.url === '/login' || this.router.url === '/register';
  }
}
