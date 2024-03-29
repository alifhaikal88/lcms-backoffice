import { Injectable } from '@angular/core';
import {
    HttpRequest,
    HttpHandler,
    HttpEvent,
    HttpInterceptor,
    HttpErrorResponse
} from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { finalize, catchError } from 'rxjs/operators';
import {LoaderService} from "@app/services/loader.service";

@Injectable()
export class LoaderInterceptor implements HttpInterceptor {

    constructor(private loaderService: LoaderService) {}

    intercept(request: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
        this.loaderService.show();
        return next.handle(request).pipe(
            catchError((error: HttpErrorResponse) => {
                this.loaderService.hide();
                return throwError(error);
            }),
            finalize(() => this.loaderService.hide())
        );
    }
}
