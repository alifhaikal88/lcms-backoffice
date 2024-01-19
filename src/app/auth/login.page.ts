import {Component, OnDestroy, OnInit} from '@angular/core';
import {select, Store} from '@ngrx/store';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {UntilDestroy} from '@ngneat/until-destroy';
import {Router} from '@angular/router';
import {Observable} from 'rxjs';
import {loginAction} from '@app/core/authentication/state/authentication.action';
import {
    selectAuthError,
    selectAuthLoading,
    selectAuthStatus
} from '@app/core/authentication/state/authentication.selector';
import {AuthenticationService} from '@app/services/authentication.service';

@UntilDestroy()
@Component({
    selector: 'lcms-login',
    templateUrl: './login.page.html'
})
export class LoginPage implements OnInit, OnDestroy {
    isLoading$: Observable<boolean>;
    status$: Observable<string | null | undefined>;
    error$: Observable<string | null | undefined>;
    isLoading: boolean = false;
    isLogin: boolean = false;
    isReset: boolean = false;
    loginForm: FormGroup;

    constructor(private store: Store<any>,
                private router: Router,
                private authenticationService: AuthenticationService,
                private fb: FormBuilder) {
        this.isLoading$ = this.store.pipe(select(selectAuthLoading));
        this.status$ = this.store.pipe(select(selectAuthStatus));
        this.error$ = this.store.pipe(select(selectAuthError));

        this.loginForm = this.fb.group({
                username: ['', Validators.required],
                password: ['abc123', Validators.required]
            }
        );
    }

    ngOnInit(): void {
        if (this.authenticationService.isLoggedIn) {
            this.router.navigate(['/']);
        }

        this.reload();
    }

    login(): void {
        const username = this.loginForm.controls['username'].value;
        const password = this.loginForm.controls['password'].value;
        this.store.dispatch(loginAction({username, password}));
    }

    reload() {
        this.isLogin = true;
        this.isReset = false;
    }

    forgotPassword() {
        this.isLogin = false;
        this.isReset = true;
        this.router.navigate(['/reset-password'])
    }

    help() {
        this.router.navigate(['emailto:sysadmin@canang.com.my']);
    }

    ngOnDestroy(): void {
    }
}
