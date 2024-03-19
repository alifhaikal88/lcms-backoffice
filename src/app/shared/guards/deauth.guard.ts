import {Injectable} from '@angular/core';
import {ActivatedRouteSnapshot, CanActivate, Router, RouterStateSnapshot} from '@angular/router';
import {LocalStorageService} from '@app/services/local-storage.service';
import {AuthenticationService} from '@app/services/authentication.service';
import {logoutSuccessAction} from '@app/core/authentication/store/authentication.action';
import {Store} from '@ngrx/store';

@Injectable({
    providedIn: 'root'
})
export class DeauthGuard implements CanActivate {
    constructor(
        private localStorageService: LocalStorageService,
        private authenticationService: AuthenticationService,
        private store: Store<any>,
        private router: Router
    ) {}

    async canActivate(
        route: ActivatedRouteSnapshot,
        state: RouterStateSnapshot
    ): Promise<boolean> {
        if (!this.authenticationService.isLoggedIn) {
            return true;
        } else {
            this.store.dispatch(logoutSuccessAction(null));
            return false;
        }
    }
}
