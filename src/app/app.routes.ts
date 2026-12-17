import { Routes } from '@angular/router';
import { HomeComponent } from './home/home';
import { TaskComponent } from './task/task';
import { CoursesComponent } from './courses/courses';
import { CatalogueComponent } from './catalogue/catalogue';
import { AboutComponent } from './about/about';

export const routes: Routes = [
  { path: '', component: HomeComponent, title: 'Home | TaskFlow' },
  { path: 'task', component: TaskComponent, title: 'Tasks | TaskFlow' },
  { path: 'courses', component: CoursesComponent, title: 'Courses | TaskFlow' },
  { path: 'catalogue', component: CatalogueComponent, title: 'Catalogue | TaskFlow' },
  { path: 'about', component: AboutComponent, title: 'About | TaskFlow' },
  { path: '**', redirectTo: '' }
];
