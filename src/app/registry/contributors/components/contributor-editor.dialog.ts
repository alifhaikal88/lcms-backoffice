import {Component, EventEmitter, Input, OnDestroy, OnInit, Output, ViewChild} from '@angular/core';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {Dialog} from 'primeng/dialog';
import {ExemptionClaim} from '@app/shared/models/exemption-claim.model';
import {ExemptionClaimItem} from '@app/shared/models/exemption-claim-item.model';

@Component({
    selector: 'lcms-exemption-claim-editor-dialog',
    templateUrl: './exemption-claim-editor.dialog.html'
})

export class ContributorEditorDialog implements OnInit, OnDestroy {

    editorForm: FormGroup;
    @ViewChild('dlg', {static: true}) dialog: Dialog;
    @Input() showDialog: boolean;
    @Input() ExemptionClaim: ExemptionClaim;
    @Output() update: EventEmitter<ExemptionClaim> = new EventEmitter<ExemptionClaim>();
    @Output() hideDialog: EventEmitter<boolean> = new EventEmitter<boolean>();

    constructor(public fb: FormBuilder) {
    }

    ngOnInit() {
        this.editorForm = this.fb.group({
            description: [null, Validators.required],
            supplier: [null, Validators.required],
        });
    }

    doUpdate() {
        const value: ExemptionClaim = {
            ...this.ExemptionClaim,
            ...this.editorForm.value
        };
        this.update.emit(value);
        this.hide();
    }


    show() {
        this.editorForm.patchValue(this.ExemptionClaim);
    }

    hide() {
        this.editorForm.reset();
        this.showDialog = false;
        this.hideDialog.emit(this.showDialog);
    }

    ngOnDestroy() {
        this.update.unsubscribe();
    }
}
