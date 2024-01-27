import {Component, EventEmitter, OnInit, Output} from '@angular/core';
import {Store} from '@ngrx/store';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {UntilDestroy} from '@ngneat/until-destroy';
import {Router} from '@angular/router';
import {passwordRecoveryAction} from '@app/recovery/store/recovery.action';

@UntilDestroy()
@Component({
    selector: 'lcms-aunauthorized',
    templateUrl: './unauthorized.page.html'
})
export class UnauthorizedPage implements OnInit {

    constructor(private store: Store<any>,
                public router: Router,
                private fb: FormBuilder) {
    }

    ngOnInit(): void {
    }

    gotoLogin() {
        this.router.navigate(['login']);
    }
}
