import { HttpInterceptorFn, HttpErrorResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, throwError } from 'rxjs';
import { NotificationService } from '../services/notification.service';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const notifications = inject(NotificationService);

  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      switch (error.status) {
        case 400:
          notifications.showWarning(
            error.error?.message ?? 'Richiesta non valida (400)'
          );
          break;

        case 401:
          notifications.showError(
            'Sessione scaduta. Effettua nuovamente il login.'
          );
          break;

        case 403:
          notifications.showError(
            'Accesso negato. Non hai i permessi per questa operazione.'
          );
          break;

        case 404:
          notifications.showWarning('Risorsa non trovata (404).');
          break;

        case 500:
          notifications.showError(
            error.error?.message ?? 'Errore del server'
          );
          break;

        default:
          notifications.showError(`Errore di rete (${error.status})`);
          break;
      }

      return throwError(() => error);
    })
  );
};
