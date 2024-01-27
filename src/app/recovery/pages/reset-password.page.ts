import {Component, EventEmitter, OnInit, Output} from '@angular/core';
import {Store} from '@ngrx/store';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {UntilDestroy} from '@ngneat/until-destroy';
import {Router} from '@angular/router';
import {passwordRecoveryAction} from '@app/recovery/store/recovery.action';

@UntilDestroy()
@Component({
    selector: 'lcms-reset-password',
    templateUrl: './reset-password.page.html'
})
export class ResetPasswordPage implements OnInit {
    recoveryForm: FormGroup;
    @Output() completed: EventEmitter<boolean> = new EventEmitter<boolean>();

    constructor(private store: Store<any>,
                public router: Router,
                private fb: FormBuilder) {
        this.recoveryForm = this.fb.group({
                email: ['', Validators.required],
            }
        );
    }

    ngOnInit(): void {
    }

    forgotPassword() {
        const recovery = {email: this.recoveryForm.controls.email.value};
        this.store.dispatch(passwordRecoveryAction(recovery));
    }

    login() {
        this.completed.emit();
    }

    back() {
        history.back();
    }
}
