import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'account/transactions',
    pathMatch: 'full',
  },
  {
    path: 'account/transactions',
    loadComponent: () =>
      import('./features/account/transactions/transactions.component').then(
        (m) => m.TransactionsComponent
      ),
  },
  {
    path: '**',
    redirectTo: 'account/transactions',
  },
];
