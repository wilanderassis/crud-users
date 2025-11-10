import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'users',
    pathMatch: 'full'
  },
  {
    path: 'users',
    loadComponent: () =>
      import('./features/users/user-list/user-list.component')
        .then(c => c.UserListComponent)
  },
  {
    path: 'users/create',
    loadComponent: () =>
      import('./features/users/user-form/user-form.component')
        .then(c => c.UserFormComponent)
  },
  {
    path: 'users/edit/:id',
    loadComponent: () =>
      import('./features/users/user-form/user-form.component')
        .then(c => c.UserFormComponent)
  },
  {
    path: 'users/detail/:id',
    loadComponent: () =>
      import('./features/users/user-detail/user-detail.component')
        .then(c => c.UserDetailComponent)
  }
];
