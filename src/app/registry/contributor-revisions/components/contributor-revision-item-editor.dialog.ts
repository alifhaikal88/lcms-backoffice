import {Component, EventEmitter, Input, OnDestroy, OnInit, Output, ViewChild} from '@angular/core';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {Dialog} from 'primeng/dialog';
import {ContributorRevision} from '@app/shared/models/contributor-revision.model';
import {ContributorRevisionItem} from '@app/shared/models/contributor-revision-item.model';

@Component({
    selector: 'lcms-contributor-revision-item-editor-dialog',
    templateUrl: './contributor-revision-item-editor.dialog.html'
})

export class ContributorRevisionItemEditorDialog implements OnInit, OnDestroy {

    editorForm: FormGroup;
    isEdit: boolean = false;

    @ViewChild('dlg', {static: true}) dialog!: Dialog;
    @Input() showDialog: boolean = false;
    @Input() contributorRevision!: ContributorRevision;
    @Input() contributorRevisionItem!: ContributorRevisionItem | null;
    @Output() onAdd: EventEmitter<ContributorRevisionItem> = new EventEmitter<ContributorRevisionItem>();
    @Output() onUpdate: EventEmitter<ContributorRevisionItem> = new EventEmitter<ContributorRevisionItem>();
    @Output() onDelete: EventEmitter<ContributorRevisionItem> = new EventEmitter<ContributorRevisionItem>();
    @Output() hideDialog: EventEmitter<boolean> = new EventEmitter<boolean>();

    constructor(public fb: FormBuilder) {
        this.editorForm = this.fb.group({
            contributor: [null, Validators.required],
            revisionType: [null, Validators.required],
        });
    }

    ngOnInit() {
    }

    updateItem() {
        const value: ContributorRevisionItem = {
            ...this.contributorRevisionItem,
            ...this.editorForm.value
        };
        this.onUpdate.emit(value);
        this.hide();
    }

    addItem() {
        const tag: ContributorRevisionItem = {
            ...this.editorForm.value
        };
        this.onAdd.emit(tag);
        this.hide();
    }

    show() {
        this.isEdit = this.contributorRevisionItem != null;
        if (this.isEdit) {
            if (this.contributorRevisionItem) {
                this.editorForm.patchValue(this.contributorRevisionItem);
            } else {
                this.editorForm.reset();
            }
        }
    }

    hide() {
        this.editorForm.reset();
        this.editorForm.patchValue({
            part: null,
            store: null,
            quantity: 0.00,
        });
        this.showDialog = false;
        this.hideDialog.emit(this.showDialog);
    }

    ngOnDestroy() {
        this.onAdd.unsubscribe();
        this.onUpdate.unsubscribe();
        this.onDelete.unsubscribe();
    }
}
