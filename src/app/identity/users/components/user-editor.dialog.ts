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
import {User} from '@app/shared/models/user.model';
import {AppState} from '@app/core/core.state';
import {select, Store} from '@ngrx/store';
import {UntilDestroy, untilDestroyed} from '@ngneat/until-destroy';
import {selectUserDetail} from '@app/identity/users/store/user.selector';
import {filter} from 'rxjs/operators';
import {findUserFormByUsernameAction} from '@app/identity/users/store/user.action';
import {UserDetail} from "@app/shared/models/user-registerer.model";

@UntilDestroy()
@Component({
    selector: 'lcms-user-editor-dialog',
    templateUrl: './user-editor.dialog.html'
})

export class UserEditorDialog implements OnInit, OnChanges, OnDestroy {

    userRegistrar: UserDetail;
    editorForm: FormGroup;
    isSubmitted: boolean = false;
    isEdit: boolean = false;
    @ViewChild('dlg', {static: true}) dialog!: Dialog;
    @Input() showDialog: boolean = false;
    @Input() user: User;
    @Output() onAdd: EventEmitter<UserDetail> = new EventEmitter<UserDetail>();
    @Output() onUpdate: EventEmitter<UserDetail> = new EventEmitter<UserDetail>();
    @Output() onClose: EventEmitter<boolean> = new EventEmitter<boolean>();

    constructor(public fb: FormBuilder,
                public store: Store<AppState>) {
        this.editorForm = this.fb.group({
            name: [null, Validators.required],
            realName: [null, Validators.required],
            email: [null, Validators.required],
            identityNo: [null, Validators.required],
        });
    }

    ngOnInit() {
    }

    addUser() {
        this.isSubmitted = true;
        const user: UserDetail = {
            ...this.editorForm.value
        };
        this.onAdd.emit(user);
        this.hide();
    }

    updateUser() {
        this.isSubmitted = true;
        const user: UserDetail = {
            ...this.user,
            ...this.editorForm.value
        };
        this.onUpdate.emit(user);
        this.hide();
    }

    ngOnChanges(changes: { [propName: string]: SimpleChange }): void {
        if (changes['user']) {
            if (this.user) {
                this.store.dispatch(findUserFormByUsernameAction({name: this.user.name}));
                this.store.pipe(
                    untilDestroyed(this),
                    select(selectUserDetail),
                    filter(userRegistrar => userRegistrar.name != null))
                    .subscribe(userRegistrar => {
                        this.userRegistrar = userRegistrar;
                    });
            }
        }
    }

    show() {
        this.isSubmitted = false;
        this.isEdit = this.user != null;
        if (this.isEdit) {
            this.editorForm.patchValue(this.userRegistrar);
        }
    }

    hide() {
        this.editorForm.reset();
        this.showDialog = false;
        this.isSubmitted = false;
        this.onClose.emit(this.showDialog);
    }

    ngOnDestroy() {
        this.onAdd.unsubscribe();
        this.onUpdate.unsubscribe();
        this.onClose.unsubscribe();
    }
}
