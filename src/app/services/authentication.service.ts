import {JwtHelperService} from '@auth0/angular-jwt';
import {HttpBackend, HttpClient, HttpHeaders} from '@angular/common/http';
import {LoginRequest} from '../core/authentication/models/login-request.model';
import {Observable, timer} from 'rxjs';
import {ApplicationSuccess} from '../shared/models/application-success.model';
import {
    AUTH_STAFF,
    AUTH_USER,
    SESSION_EXPIRED,
    TOKEN_AUTH_PASSWORD,
    TOKEN_AUTH_USERNAME,
    TOKEN_NAME
} from '../app.constants';
import {environment} from "@app/environments/environment";
import {AuthResult} from "@app/shared/models/auth-result.model";
import {Injectable} from "@angular/core";
import {Store} from "@ngrx/store";
import {logoutAction, notifyTimeoutAction} from "@app/core/authentication/store/authentication.action";

@Injectable()
export class AuthenticationService {

    private ENDPOINT_API: string = `${environment.endpoint}/oauth`;
    private REVOKE_API: string = `${environment.endpoint}/api/identity`;

    private userRoles: string[] = [];
    public parsedToken: any;
    private readonly httpOptions: any;
    private httpClient: HttpClient;
    private timeoutTimer$: any;

    constructor(private http: HttpClient,
                private handler: HttpBackend,
                private store: Store<any>,
                private jwtHelper: JwtHelperService) {
        let v = btoa(TOKEN_AUTH_USERNAME + ':' + TOKEN_AUTH_PASSWORD);
        this.httpOptions = {
            headers: new HttpHeaders()
                .set('Content-Type', 'application/x-www-form-urlencoded')
                .set('Authorization', `Basic ${v}`)
        };
        this.httpClient = http;
    }

    login(login: LoginRequest): Observable<AuthResult> {
        let v = btoa(TOKEN_AUTH_USERNAME + ':' + TOKEN_AUTH_PASSWORD);
        const url = `${this.ENDPOINT_API}/token`;
        const body = `username=${encodeURIComponent(login.username)}&password=${encodeURIComponent(login.password)}&grant_type=password`;
        const headers = new HttpHeaders()
            .set('Content-Type', 'application/x-www-form-urlencoded')
            .set('Authorization', `Basic ${v}`);
        this.httpClient = new HttpClient(this.handler);
        return this.httpClient.post<AuthResult>(url, body, {headers});
    }

    logout(): Observable<ApplicationSuccess> {
        const url = `${this.REVOKE_API}/revoke-token`;
        return this.http.post<ApplicationSuccess>(url, this.httpOptions);
    }

    get isLoggedIn() {
        const token = this.jwtHelper.tokenGetter();
        if (!token) {
            return false;
        }

        return !this.jwtHelper.isTokenExpired();
    }

    parseRoles(token: string): void {
        this.parsedToken = this.jwtHelper.decodeToken(token);
        this.userRoles = this.parsedToken.authorities;
    }

    flushStorage() {
        localStorage.removeItem(TOKEN_NAME);
        localStorage.removeItem(AUTH_STAFF);
        localStorage.removeItem(AUTH_USER);
        this.removeSessionTimeOut();
    }

    public getRoles(): string[] {
        const item: string | null = localStorage.getItem(TOKEN_NAME);
        const parsedToken = this.jwtHelper.decodeToken(`${item}`);
        return parsedToken.authorities;
    }

    public getToken() {
        return localStorage.getItem(TOKEN_NAME);
    }

    private setSessionTimeOut(period) {
        localStorage.setItem(SESSION_EXPIRED, period);
    }

    private getSessionTimeOut() {
        return localStorage.getItem(SESSION_EXPIRED);
    }

    private removeSessionTimeOut() {
        localStorage.removeItem(SESSION_EXPIRED);
    }

    private getTimeout() {
        var item = localStorage.getItem(AUTH_USER);
        var user = JSON.parse(item);
        return user.profile.timeout;
    }

    public refreshSessionTimeOut() {
        if (this.getTimeout()) {
            var dt = new Date();
            dt.setMinutes(dt.getMinutes() + (parseInt(this.getTimeout())));
            this.setSessionTimeOut(dt.getTime())
        }
    }

    public startSessionChecker() {
        if (this.getTimeout()) {
            if (!this.timeoutTimer$) {
                this.timeoutTimer$ = timer(5000, 5000)
                    .subscribe(() => {
                        this.validateSession();
                    })
            }
        }
    }

    public stopSessionChecker() {
        if (this.timeoutTimer$) {
            this.timeoutTimer$.unsubscribe();
            this.timeoutTimer$ = undefined;
        }
    }

    private validateSession() {
        var sessionTimeOut = this.getSessionTimeOut();
        var dt = new Date(parseInt(sessionTimeOut));
        var diff = dt.getTime() - new Date().getTime();

        if (diff < (30 * 1000)) {
            this.store.dispatch(notifyTimeoutAction());
            return false;
        } else if (new Date() > dt) {
            this.store.dispatch(logoutAction());
            return false;
        }
        return true;
    }

    public validateAndExtendSession() {
        if (this.validateSession()) {
            this.refreshSessionTimeOut()
        }
    }
}
