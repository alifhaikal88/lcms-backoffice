import {Component, EventEmitter, Input, OnDestroy, OnInit, Output, ViewChild} from '@angular/core';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {Dialog} from 'primeng/dialog';
import {ExemptionClaim} from '@app/shared/models/exemption-claim.model';
import {ExemptionClaimItem} from '@app/shared/models/exemption-claim-item.model';

@Component({
    selector: 'lcms-exemption-claim-item-editor-dialog',
    templateUrl: './exemption-claim-item-editor.dialog.html'
})

export class ContributorItemEditorDialog implements OnInit, OnDestroy {

    editorForm: FormGroup;
    isEdit: boolean;
    @ViewChild('dlg', {static: true}) dialog: Dialog;
    @Input() showDialog: boolean;
    @Input() exemptionClaim: ExemptionClaim;
    @Input() exemptionClaimItem: ExemptionClaimItem;
    @Output() add: EventEmitter<ExemptionClaimItem> = new EventEmitter<ExemptionClaimItem>();
    @Output() update: EventEmitter<ExemptionClaimItem> = new EventEmitter<ExemptionClaimItem>();
    @Output() delete: EventEmitter<ExemptionClaimItem> = new EventEmitter<ExemptionClaimItem>();
    @Output() hideDialog: EventEmitter<boolean> = new EventEmitter<boolean>();

    constructor(public fb: FormBuilder) {
    }

    ngOnInit() {
        this.editorForm = this.fb.group({
            documentNo: [null, Validators.required],
            description: [null, Validators.required],
            exemptionCode: [null, Validators.required],
            amount: [0.00, Validators.required],
        });
    }

    updateItem() {
        const value: ExemptionClaimItem = {
            ...this.exemptionClaimItem,
            ...this.editorForm.value
        };
        this.update.emit(value);
        this.hide();
    }

    addItem() {
        const tag: ExemptionClaimItem = {
            ...this.editorForm.value
        };
        this.add.emit(tag);
        this.hide();
    }

    show() {
        this.isEdit = this.exemptionClaimItem != null;
        if (this.isEdit) {
            this.editorForm.patchValue(this.exemptionClaimItem);
        }
    }

    hide() {
        this.editorForm.reset();
        this.editorForm.patchValue({
            procuredProduct: null,
            unitCode: null,
            taxCode: null,
            quantity: 0.00,
            price: 0.00,
            pretaxAmount: 0.00,
            taxAmount: 0.00,
            subtotalAmount: 0.00,
        });
        this.showDialog = false;
        this.hideDialog.emit(this.showDialog);
    }

    ngOnDestroy() {
        this.add.unsubscribe();
        this.update.unsubscribe();
        this.delete.unsubscribe();
    }
}
