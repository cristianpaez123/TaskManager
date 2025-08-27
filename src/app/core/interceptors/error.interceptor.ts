import { HttpInterceptorFn, HttpErrorResponse } from '@angular/common/http';
import { catchError, throwError } from 'rxjs';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      console.error('[HTTP ERROR]', error.status, error.message);

      if (error.status === 401) {
        alert('No autorizado. Por favor inicia sesión nuevamente.');
      } else if (error.status === 500) {
        alert('Error en el servidor, inténtalo más tarde.');
      } else {
        alert('Ocurrió un error inesperado.');
      }

      return throwError(() => error);
    })
  );
};