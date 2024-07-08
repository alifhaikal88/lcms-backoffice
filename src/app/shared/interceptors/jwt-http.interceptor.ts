import {HttpEvent, HttpHandler, HttpInterceptor, HttpRequest} from '@angular/common/http';
import {Injectable} from '@angular/core';
import {Observable} from 'rxjs';
import {AuthenticationService} from "@app/services/authentication.service";

@Injectable({providedIn: 'root'})
export class JwtHttpInterceptor implements HttpInterceptor {
    constructor(private authenticationService: AuthenticationService) {
    }

    intercept(request: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
        const ignore =
            typeof request.body === 'undefined'
            || request.body === null
            || request.body.toString() === '[object FormData]'
            || request.headers.has('Content-Type');


        var index = request.url.indexOf("authenticated");
        if (index == -1) {
            this.authenticationService.startSessionChecker();
            this.authenticationService.validateAndExtendSession();
        }

        if (ignore) {
            return next.handle(request);
        }

        const cloned = request.clone({
            headers: request.headers
                .set('Content-Type', 'application/json')
        });

        return next.handle(cloned);
    }
}
