import {
    Component,
    EventEmitter,
    Input,
    OnChanges,
    OnDestroy,
    OnInit,
    Output,
    SimpleChange,
    ViewChild
} from '@angular/core';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {Dialog} from 'primeng/dialog';
import {AppState} from '@app/core/core.state';
import {select, Store} from '@ngrx/store';
import {UntilDestroy, untilDestroyed} from '@ngneat/until-destroy';
import {PasswordResetter} from "@app/shared/models/password-resetter.model";
import {passwordMatchValidator} from '@app/shared/validators/password-match.validator';

@UntilDestroy()
@Component({
    selector: 'lcms-staff-password-resetter-dialog',
    templateUrl: './staff-password-resetter.dialog.html'
})

export class StaffPasswordResetterDialog implements OnInit, OnDestroy {
    editorForm: FormGroup;
    @ViewChild('dlg', {static: true}) dialog: Dialog;
    @Input() showDialog: boolean;
    @Output() onReset: EventEmitter<PasswordResetter> = new EventEmitter<PasswordResetter>();
    @Output() onClose: EventEmitter<boolean> = new EventEmitter<boolean>();

    constructor(public fb: FormBuilder,
                public store: Store<AppState>) {
    }

    ngOnInit() {
        this.editorForm = this.fb.group({
            password: ['', Validators.required],
            passwordAgain: ['', Validators.required],
        }, {validator: passwordMatchValidator});
    }

    resetPassword() {
        const resetter: PasswordResetter = {
            newPassword: this.editorForm.value.password
        };
        this.onReset.emit(resetter);
        this.hide();
    }

    show() {
    }

    hide() {
        this.editorForm.reset();
        this.showDialog = false;
        this.onClose.emit(this.showDialog);
    }

    ngOnDestroy() {
        this.onReset.unsubscribe();
        this.onClose.unsubscribe();
    }

}
