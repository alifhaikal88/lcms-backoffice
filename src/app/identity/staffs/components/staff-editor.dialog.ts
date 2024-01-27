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
import {Staff} from '@app/shared/models/staff.model';
import {AppState} from '@app/core/core.state';
import {select, Store} from '@ngrx/store';
import {UntilDestroy, untilDestroyed} from '@ngneat/until-destroy';
import {filter} from 'rxjs/operators';
import {StaffRegisterer} from "@app/shared/models/staff-registerer.model";
import {findStaffDetailByUsernameAction} from "@app/identity/staffs/state/staff.action";
import {selectStaffDetail} from "@app/identity/staffs/state/staff.selector";

@UntilDestroy()
@Component({
    selector: 'lcms-staff-editor-dialog',
    templateUrl: './staff-editor.dialog.html'
})

export class StaffEditorDialog implements OnInit, OnChanges, OnDestroy {
    staffForm: StaffRegisterer;
    editorForm: FormGroup;
    isEdit: boolean = false;
    isSubmitted: boolean = false;
    @ViewChild('dlg', {static: true}) dialog!: Dialog;
    @Input() showDialog: boolean = false;
    @Input() staff: Staff | null;
    @Output() onAdd: EventEmitter<StaffRegisterer> = new EventEmitter<StaffRegisterer>();
    @Output() onUpdate: EventEmitter<StaffRegisterer> = new EventEmitter<StaffRegisterer>();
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

    addStaff() {
        this.isSubmitted = true;
        const staff: StaffRegisterer = {
            ...this.editorForm.value
        };
        this.onAdd.emit(staff);
        this.hide();
    }

    updateStaff() {
        this.isSubmitted = true;
        const staff: StaffRegisterer = {
            ...this.staff,
            ...this.editorForm.value
        };
        this.onUpdate.emit(staff);
        this.hide();
    }

    ngOnChanges(changes: { [propName: string]: SimpleChange }): void {
        if (changes['staff']) {
            if (this.staff) {
                this.store.dispatch(findStaffDetailByUsernameAction({name: this.staff.name}));
                this.store.pipe(
                    untilDestroyed(this),
                    select(selectStaffDetail),
                    filter(staffForm => staffForm.name != null))
                    .subscribe(staffForm => {
                        this.staffForm = staffForm;
                    });
            }
        }
    }

    show() {
        this.isSubmitted = false;
        this.isEdit = this.staff != null;
        if (this.isEdit) {
            this.editorForm.patchValue(this.staffForm);
        }
    }

    hide() {
        this.isSubmitted = false;
        this.editorForm.reset();
        this.showDialog = false;
        this.onClose.emit(this.showDialog);
    }

    ngOnDestroy() {
        this.onAdd.unsubscribe();
        this.onUpdate.unsubscribe();
        this.onClose.unsubscribe();
    }
}
