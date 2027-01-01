import { Routes } from '@angular/router';
import { Home } from './home/home';
import { About } from './about/about';
import { Task } from './task/task';
import { Courses } from './courses/courses';
import { Catalogue } from './catalogue/catalogue';
import { Formulaire } from './formulaire/formulaire';
import { PersonList } from './person-list/person-list';
import { RecetteList } from './recette-list/recette-list';
export const routes: Routes = [
  { path: '', component: Home },
  { path: 'task', component: Task },
  { path: 'about', component: About },
  { path: 'courses', component: Courses },
{ path: 'catalogue', component: Catalogue },
{ path: 'formulaire', component: Formulaire },
  { path: 'personnes', component: PersonList },
    { path: 'recettes', component: RecetteList }

];