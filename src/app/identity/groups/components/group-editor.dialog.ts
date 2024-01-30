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
import {Group} from '@app/shared/models/group.model';
import {AppState} from '@app/core/core.state';
import {select, Store} from '@ngrx/store';
import {UntilDestroy, untilDestroyed} from '@ngneat/until-destroy';
import {filter} from 'rxjs/operators';
import {findGroupByIdAction} from "@app/identity/groups/state/group.action";
import {selectGroup} from "@app/identity/groups/state/group.selector";

@UntilDestroy()
@Component({
    selector: 'lcms-group-editor-dialog',
    templateUrl: './group-editor.dialog.html'
})
export class GroupEditorDialog implements OnInit, OnChanges, OnDestroy {
    editorForm: FormGroup;
    isSubmitted: boolean = false;
    isEdit: boolean = false;
    @ViewChild('dlg', {static: true}) dialog!: Dialog;
    @Input() showDialog: boolean = false;
    @Input() group: Group;
    @Output() onAdd: EventEmitter<Group> = new EventEmitter<Group>();
    @Output() onUpdate: EventEmitter<Group> = new EventEmitter<Group>();
    @Output() onClose: EventEmitter<boolean> = new EventEmitter<boolean>();

    constructor(public fb: FormBuilder,
                public store: Store<AppState>) {

        this.editorForm = this.fb.group({
            name: [null, Validators.required],
        });
    }

    ngOnInit() {
    }

    addGroup() {
        this.isSubmitted = true;
        const group: Group = {
            ...this.editorForm.value
        };
        this.onAdd.emit(group);
        this.hide();
    }

    updateGroup() {
        this.isSubmitted = true;
        const group: Group = {
            ...this.group,
            ...this.editorForm.value
        };
        this.onUpdate.emit(group);
        this.hide();
    }

    ngOnChanges(changes: { [propName: string]: SimpleChange }): void {
        if (changes['group']) {
            if (this.group) {
                this.store.dispatch(findGroupByIdAction({id: this.group.id}));
                this.store.pipe(
                    untilDestroyed(this),
                    select(selectGroup),
                    filter(group => group.name != null))
                    .subscribe(group => {
                        this.group = group;
                    });
            }
        }
    }

    show() {
        this.isSubmitted = false;
        this.isEdit = this.group != null;
        if (this.isEdit) {
            this.editorForm.patchValue(this.group);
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
