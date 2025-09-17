import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },
  {
    path: 'login',
    // Correct way for standalone components
    loadComponent: () => import('./pages/login/login.page').then(m => m.LoginPage)
  },
  {
    path: 'home',
    // Correct way for standalone components
    loadComponent: () => import('./home/home.page').then(m => m.HomePage)
  },
  {
    path: 'run',
    // Correct way for standalone components
    loadComponent: () => import('./pages/run/run.page').then(m => m.RunPage)
  },
  {
    path: 'run/:friendId',
    // Correct way for standalone components
    loadComponent: () => import('./pages/run/run.page').then(m => m.RunPage)
  },
  {
    path: 'history',
    // Correct way for standalone components
    loadComponent: () => import('./pages/history/history.page').then(m => m.HistoryPage)
  },
];