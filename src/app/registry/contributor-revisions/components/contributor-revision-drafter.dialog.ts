import {Component, EventEmitter, Input, OnDestroy, OnInit, Output, ViewChild} from '@angular/core';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {Dialog} from 'primeng/dialog';
import {ExemptionClaim} from '@app/shared/models/exemption-claim.model';
import {ExemptionClaimDrafter} from '@app/shared/models/exemption-claim-drafter.model';

@Component({
    selector: 'lcms-exemption-claim-drafter-dialog',
    templateUrl: './exemption-claim-drafter.dialog.html'
})

export class ContributorDrafterDialog implements OnInit, OnDestroy {

    editorForm: FormGroup;
    @ViewChild('dlg', {static: true}) dialog: Dialog;
    @Input() showDialog: boolean;
    @Input() exemptionClaim: ExemptionClaim;
    @Output() draft: EventEmitter<ExemptionClaimDrafter> = new EventEmitter<ExemptionClaimDrafter>();
    @Output() hideDialog: EventEmitter<boolean> = new EventEmitter<boolean>();

    constructor(public fb: FormBuilder) {
    }

    ngOnInit() {
        this.editorForm = this.fb.group({
            description: [null, Validators.required],
        });
    }

    doDraft() {
        const value: ExemptionClaimDrafter = {
            ...this.exemptionClaim,
            ...this.editorForm.value
        };
        this.draft.emit(value);
        this.hide();
    }


    show() {
        this.editorForm.patchValue(this.exemptionClaim);
    }

    hide() {
        this.editorForm.reset();
        this.showDialog = false;
        this.hideDialog.emit(this.showDialog);
    }

    ngOnDestroy() {
        this.draft.unsubscribe();
    }
}
