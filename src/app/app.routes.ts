import { Routes } from '@angular/router';
import { TaskListComponent } from './features/tasks/components/task-list/task-list';
import { TaskFormComponent } from './features/tasks/components/task-form/task-form';

export const routes: Routes = [
  { path: '', component: TaskListComponent },
  { path: 'create', component: TaskFormComponent },
  { path: 'edit/:id', component: TaskFormComponent },
  { path: '**', redirectTo: '' }
];
