import { HttpInterceptorFn } from '@angular/common/http';
import { tap, finalize } from 'rxjs/operators';

export const loggingInterceptor: HttpInterceptorFn = (req, next) => {
  const startTime = Date.now();
  const reqId = Math.random().toString(36).substring(2, 8).toUpperCase();

  console.group(`[HTTP] ${req.method} ${req.url} [${reqId}]`);
  console.log('Headers:', req.headers.keys().join(', '));
  if (req.body) {
    console.log('Body:', req.body);
  }

  return next(req).pipe(
    tap({
      next: (event) => {
        console.log(`[HTTP] Response received for [${reqId}]`, event);
      },
      error: (err) => {
        console.warn(`[HTTP] Error for [${reqId}]:`, err.status, err.message);
      },
    }),
    finalize(() => {
      const elapsed = Date.now() - startTime;
      console.log(`[HTTP] [${reqId}] completed in ${elapsed}ms`);
      console.groupEnd();
    })
  );
};
