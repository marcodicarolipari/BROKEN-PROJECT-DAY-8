import { HttpInterceptorFn, HttpErrorResponse } from '@angular/common/http';
import { catchError, delay, retry, throwError, timer } from 'rxjs';

const MAX_RETRIES = 3;
const BACKOFF_DELAYS = [1000, 2000, 4000]; // 1s, 2s, 4s

export const retryInterceptor: HttpInterceptorFn = (req, next) => {
  // Only retry GET requests
  if (req.method !== 'GET') {
    return next(req);
  }

  return next(req).pipe(
    retry({
      count: MAX_RETRIES,
      delay: (error: HttpErrorResponse, retryCount: number) => {
        // Don't retry client errors (4xx)
        if (error.status >= 400 && error.status < 500) {
          return throwError(() => error);
        }

        // Retry on server errors (5xx) and network errors
        if (error.status >= 500 || error.status === 0) {
          const delayMs = BACKOFF_DELAYS[retryCount - 1];
          console.log(
            `[RETRY] Retrying GET ${req.url} (attempt ${retryCount}/${MAX_RETRIES}) after ${delayMs}ms`
          );

          // Clone request with X-Retry-Attempt header
          const retryReq = req.clone({
            headers: req.headers.set('X-Retry-Attempt', String(retryCount)),
          });

          return timer(delayMs).pipe(() => next(retryReq));
        }

        // Don't retry other errors
        return throwError(() => error);
      },
    }),
    catchError((error: HttpErrorResponse) => {
      console.warn(`[RETRY] Final failure for GET ${req.url} after ${MAX_RETRIES} attempts`);
      return throwError(() => error);
    })
  );
};
