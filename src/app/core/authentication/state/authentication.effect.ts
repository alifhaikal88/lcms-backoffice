import {catchError, exhaustMap, map, tap} from 'rxjs/operators';
import {inject, Injectable} from '@angular/core';
import {Router} from '@angular/router';
import {Actions, createEffect, ofType} from '@ngrx/effects';
import {of} from 'rxjs';
import {AuthenticationService} from '@app/services/authentication.service';
import {
    loginAction,
    loginErrorAction,
    loginSuccessAction,
    LOGOUT, LOGOUT_ERROR, LOGOUT_SUCCESS,
    logoutAction,
    logoutErrorAction,
    logoutSuccessAction
} from '@app/core/authentication/state/authentication.action';
import {IdentityService} from '@app/services/identity.service';
import {AUTH_STAFF, TOKEN_NAME} from '@app/app.constants';
import {JwtHelperService} from '@auth0/angular-jwt';
import {LoginRequest} from "@app/core/authentication/models/login-request.model";
import {AuthResult} from "@app/shared/models/auth-result.model";

@Injectable()
export class AuthenticationEffects {
    redirectUrl: string = "";

    constructor(private action$: Actions,
                private router: Router,
                private jwtHelper: JwtHelperService,
                private authenticationService: AuthenticationService,
                private identityService: IdentityService) {
    }

    // https://stackoverflow.com/questions/66906412/ngrx-effect-calls-observer-multiple-times-but-only-one-action-is-dispatched
    // https://humberto.io/blog/jwt-authentication-with-angular-and-django/

    login$ = createEffect(() =>
        this.action$.pipe(
            ofType(loginAction),
            exhaustMap(req => this.authenticationService.login(req)
                .pipe(
                    map(result => loginSuccessAction({username: req.username, token: this.extractToken(result)})),
                    catchError(error => of(loginErrorAction(error)))
                )
            ),
        )
    );

    loginSuccess$ = createEffect(() =>
            this.action$.pipe(
                ofType(loginSuccessAction),
                tap(action => {
                    this.parseRoles(action.token);
                    this.setSession(action.token);
                    this.populateAuthenticatedStaff();
                    this.navigateLoginSuccess();
                }),
            ),
        {functional: true, dispatch: false}
    );

    loginError$ = createEffect(() =>
            this.action$.pipe(
                ofType(loginErrorAction),
                tap(action => {
                    this.navigateLoginError();
                }),
            ),
        {dispatch: false}
    );

    logout$ = createEffect(() =>
        this.action$.pipe(
            ofType(logoutAction),
            exhaustMap(action => this.authenticationService.logout()
                .pipe(
                    map(success => logoutSuccessAction()),
                    catchError(error => of(logoutErrorAction(error)))
                )
            ),
        )
    );

    logoutSuccess$ = createEffect(() =>
            this.action$.pipe(
                ofType(logoutSuccessAction),
                tap(action => {
                    this.authenticationService.flushStorage();
                    this.navigateLogoutSuccess();
                }),
            ),
        {dispatch: false}
    );

    logoutError$ = createEffect(() =>
            this.action$.pipe(
                ofType(logoutErrorAction),
                tap(action => {
                    this.navigateLogoutError();
                }),
            ),
        {dispatch: false}
    );

    populateAuthenticatedStaff(): void {
        this.identityService.authenticatedStaff().subscribe(
            staff => {
                localStorage.setItem(AUTH_STAFF, JSON.stringify(staff));
            }
        );
    }


    navigateLoginSuccess(): void {
        if (this.redirectUrl) {
            this.router.navigateByUrl(this.redirectUrl);
        } else {
            this.router.navigate(['/dashboard']);
        }
    }

    navigateLoginError(): void {
        this.router.navigate(['/error']);
    }

    navigateLogoutSuccess(): void {
        this.router.navigate(['/login']);
    }

    navigateLogoutError(): void {
        this.router.navigate(['/error']);
    }

    get isLoggedIn() {
        const token = this.jwtHelper.tokenGetter();
        if (!token) {
            console.log('token not found');
            return false;
        }
        console.log('isTokenValid ' + !this.jwtHelper.isTokenExpired());
        return !this.jwtHelper.isTokenExpired();
    }

    private parseRoles(token: string) {
        return this.authenticationService.parseRoles(token);
    }

    private extractToken(result: AuthResult): string {
        return result.access_token;
    }

    private setSession(token:string) {
        // const expiresAt = moment.unix(payload.exp);
        localStorage.setItem(TOKEN_NAME, token);
        // localStorage.setItem('expires_at', JSON.stringify(expiresAt.valueOf()));
    }

}
