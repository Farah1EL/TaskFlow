import { Routes } from '@angular/router';
import { Home } from './home/home';
import { About } from './about/about';
import { Task } from './task/task';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'task', component: Task },
  { path: 'about', component: About }
];