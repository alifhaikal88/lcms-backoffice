import {Component, EventEmitter, Input, OnDestroy, OnInit, Output, ViewChild} from '@angular/core';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {Dialog} from 'primeng/dialog';
import {ContributionCode} from "@app/shared/models/contribution-code.model";
import {ContributionType} from "@app/shared/models/contribution-type.enum";

@Component({
    selector: 'lcms-contribution-code-editor-dialog',
    templateUrl: './contribution-code-editor.dialog.html'
})

export class ContributionCodeEditorDialog implements OnInit, OnDestroy {

    editorForm: FormGroup;
    isEdit: boolean = false;
    @ViewChild('dlg', {static: true}) dialog!: Dialog;
    @Input() showDialog: boolean = false;
    @Input() contributionCode: ContributionCode | null = null;
    @Output() onAdd: EventEmitter<ContributionCode> = new EventEmitter<ContributionCode>();
    @Output() onUpdate: EventEmitter<ContributionCode> = new EventEmitter<ContributionCode>();
    @Output() onClose: EventEmitter<boolean> = new EventEmitter<boolean>();

    constructor(public fb: FormBuilder) {
        this.editorForm = this.fb.group({
            code: [null, Validators.required],
            description: [null, Validators.required],
            contributionType: [ContributionType.OPENING_BALANCE, Validators.required],
            accountCode: [null, Validators.required]
        });
    }

    ngOnInit() {
    }

    updateContributionCode() {
        const value: ContributionCode = {
            ...this.contributionCode,
            ...this.editorForm.value
        };
        this.onUpdate.emit(value);
        this.hide();
    }

    addContributionCode() {
        const tag: ContributionCode = {
            ...this.editorForm.value
        };
        this.onAdd.emit(tag);
        this.hide();
    }

    show() {
        this.isEdit = this.contributionCode != null;
        if (this.isEdit) {
            this.editorForm.patchValue({contributionCode: this.contributionCode}); // todo
        }
    }

    hide() {
        this.onClose.emit(false);
        this.editorForm.reset();
    }

    ngOnDestroy() {
        this.onAdd.unsubscribe();
        this.onUpdate.unsubscribe();
        this.onClose.unsubscribe();
    }
}
