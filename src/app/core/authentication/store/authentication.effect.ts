import {catchError, exhaustMap, map, tap} from 'rxjs/operators';
import {Injectable} from '@angular/core';
import {Router} from '@angular/router';
import {Actions, createEffect, ofType} from '@ngrx/effects';
import {of} from 'rxjs';
import {AuthenticationService} from '@app/services/authentication.service';
import {
    loginAction,
    loginErrorAction,
    loginSuccessAction,
    logoutAction,
    logoutErrorAction,
    logoutSuccessAction,
    notifyTimeoutAction
} from '@app/core/authentication/store/authentication.action';
import {IdentityService} from '@app/services/identity.service';
import {AUTH_STAFF, AUTH_USER, TOKEN_NAME} from '@app/app.constants';
import {JwtHelperService} from '@auth0/angular-jwt';
import {AuthResult} from "@app/shared/models/auth-result.model";
import {UntilDestroy, untilDestroyed} from "@ngneat/until-destroy";
import {LayoutService} from "@app/layout/service/app.layout.service";
import {ConfirmationService} from "primeng/api";
import {Store} from "@ngrx/store";

@UntilDestroy()
@Injectable()
export class AuthenticationEffects {
    redirectUrl: string = "";

    constructor(private action$: Actions,
                private router: Router,
                private jwtHelper: JwtHelperService,
                private layoutService: LayoutService,
                private authenticationService: AuthenticationService,
                private store: Store<any>,
                private confirmationService: ConfirmationService,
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
                    this.populateAuthenticatedUser();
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
                    map(success => logoutSuccessAction(success)),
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
                    this.authenticationService.stopSessionChecker();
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


    notifyTimeout$ = createEffect( () =>  this.action$.pipe(
            ofType(notifyTimeoutAction),
            tap(action => {
                setTimeout(() => {
                    console.log('in notifytimeout effect')
                    this.confirmationService.confirm({
                        header: 'Perhatian',
                        message: 'Sesi akan tamat dalam masa 30 saat, teruskan sesi?',
                        key: 'globalConfirmMessage',
                        acceptLabel: 'Ya',
                        rejectLabel: 'Tidak',
                        accept: () => { this.authenticationService.refreshSessionTimeOut() },
                        reject: () => { this.store.dispatch(logoutAction()); },
                    });
                }, 0);
            }),
        ),
        {dispatch: false}
    );

    populateAuthenticatedUser(): void {
        console.log('populateAuthenticatedUser');
        this.identityService.authenticatedUser().subscribe(
            user => {
                localStorage.setItem(AUTH_USER, JSON.stringify(user));
                this.authenticationService.refreshSessionTimeOut();
                this.authenticationService.startSessionChecker();
            }
        );
    }

    populateAuthenticatedStaff(): void {
        console.log('populateAuthenticatedStaff');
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
            // todo: why do we need to call service 2nd time?
            this.identityService.authenticatedUser().pipe(
                untilDestroyed(this))
                .subscribe(authUser => {
                        this.router.navigate([authUser.profile.defaultDashboardUri]);

                        // layout
                        var colorScheme;
                        switch (authUser.profile.colorScheme) {
                            case "dark":
                                colorScheme = "dark";
                                break;
                            case "dim":
                                colorScheme = "dim";
                                break;
                            case "light":
                                colorScheme = "light";
                                break;
                        }
                        this.layoutService.config.update((config) => ({
                            ...config,
                            colorScheme: colorScheme,
                        }));
                        this.layoutService.config.update((config) => ({
                            ...config,
                            scale: authUser.profile.scale,
                        }));


                    }
                );

            // lauoutService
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

    private setSession(token: string) {
        // const expiresAt = moment.unix(payload.exp);
        localStorage.setItem(TOKEN_NAME, token);
        // localStorage.setItem('expires_at', JSON.stringify(expiresAt.valueOf()));
    }
}
