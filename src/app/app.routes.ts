import { Routes } from '@angular/router';
import { Login } from './login/login';
import { Home } from './home/home';
import { About } from './about/about';
import { Register } from './register/register';
import { Users } from './users/users';

export const routes: Routes = [
    { path: '', redirectTo: 'login', pathMatch: 'full' },
    { path: 'login', component: Login },
    { path: 'home', component: Home },
    { path: 'about', component: About },
    { path: 'register', component: Register },
    { path: 'users', component: Users }
];
