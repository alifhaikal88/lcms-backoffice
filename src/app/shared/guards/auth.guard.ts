import {Injectable} from '@angular/core';
import {
    ActivatedRouteSnapshot,
    CanActivate,
    CanActivateChild,
    CanLoad,
    Data,
    Route,
    Router,
    RouterStateSnapshot,
    UrlSegment
} from '@angular/router';
import {AuthenticationService} from '@app/services/authentication.service';
import {logoutAction} from '@app/core/authentication/store/authentication.action';
import {Store} from '@ngrx/store';
import {InactivityService} from "@app/services/inactivity.service";

@Injectable({
    providedIn: 'root'
})
export class AuthGuard implements CanActivate, CanActivateChild, CanLoad {
    constructor(
        private router: Router,
        private store: Store<any>,
        private inactivityService: InactivityService,
        private authenticationService: AuthenticationService
    ) {
    }

    async canActivate(
        route: ActivatedRouteSnapshot,
        state: RouterStateSnapshot
    ): Promise<boolean> {
        return await this.validate(route.data);
    }

    async canActivateChild(
        childRoute: ActivatedRouteSnapshot,
        state: RouterStateSnapshot
    ): Promise<boolean> {
        return await this.validate(childRoute.data);
    }

    async canLoad(route: Route, segments: UrlSegment[]): Promise<boolean> {
        return await this.validate(route.data);
    }

    async validate(routeData: Data | undefined): Promise<boolean> {
        if (this.authenticationService.isLoggedIn) {
            if (this.authenticationService.getRoles()) {
                this.inactivityService.setInactivityDuration(this.authenticationService.getAuthUser().profile.timeout)
                return true;
                // } else {
                //     this.authenticationService.flushStorage();
                //     this.router.navigate(['unauthorized']);
                //     return false;
                // }
            } else {
                return false;
            }
        } else {
            this.store.dispatch(logoutAction());
            return false;
        }
    }

    async validateLogin(): Promise<boolean> {
        // const token = await this.localStorageService.getItem<string>('token');
        //
        // let isValid: boolean = false;
        //
        // if (token) {
        //     isValid = await this.authService.validateToken();
        // }
        //
        // if (isValid) {
        //     return true;
        // } else {
        //     await this.localStorageService.clear();
        //     await this.router.navigate(['/login']);
        //     return false;
        // }
        return true;
    }

    // validate function access by user role
    async validateFunctionAccess(routeData: Data): Promise<boolean> {
        // if (routeData && routeData.roles) {
        //     const roles: string[] = routeData.roles;
        //
        //     const role = await this.localStorageService.getItem<UserRole>(
        //         'role'
        //     );
        //
        //     if (roles.includes(role)) {
        //         return true;
        //     } else {
        //         await this.router.navigate(['/notfound']);
        //         return false;
        //     }
        // } else {
        //     return true;
        // }
        return true;
    }
}
