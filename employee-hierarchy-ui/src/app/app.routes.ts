import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  {
    path: 'login',
    loadComponent: () =>
      import('./features/auth/login/login.component').then(
        (m) => m.LoginComponent
      ),
  },
  {
    path: 'register',
    loadComponent: () =>
      import('./features/auth/register/register.component').then(
        (m) => m.RegisterComponent
      ),
  },
  {
    path: 'dashboard',
    loadComponent: () =>
      import('./features/dashboard/dashboard.component').then(
        (m) => m.DashboardComponent
      ),
    canActivate: [authGuard],
  },
  {
    path: 'employees',
    loadComponent: () =>
      import(
        './features/employees/employee-list/employee-list.component'
      ).then((m) => m.EmployeeListComponent),
    canActivate: [authGuard],
  },
  {
    path: 'employees/new',
    loadComponent: () =>
      import(
        './features/employees/employee-form/employee-form.component'
      ).then((m) => m.EmployeeFormComponent),
    canActivate: [authGuard],
  },
  {
    path: 'employees/:id',
    loadComponent: () =>
      import(
        './features/employees/employee-detail/employee-detail.component'
      ).then((m) => m.EmployeeDetailComponent),
    canActivate: [authGuard],
  },
  {
    path: 'employees/:id/edit',
    loadComponent: () =>
      import(
        './features/employees/employee-form/employee-form.component'
      ).then((m) => m.EmployeeFormComponent),
    canActivate: [authGuard],
  },
  {
    path: 'hierarchy',
    loadComponent: () =>
      import(
        './features/employees/employee-tree/employee-tree.component'
      ).then((m) => m.EmployeeTreeComponent),
    canActivate: [authGuard],
  },
  { path: '', redirectTo: '/dashboard', pathMatch: 'full' },
  { path: '**', redirectTo: '/dashboard' },
];
