import {Component, EventEmitter, Input, OnDestroy, OnInit, Output, ViewChild} from '@angular/core';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {Dialog} from 'primeng/dialog';
import {ContributorService} from "@app/shared/models/contributor-service.model";
import {ContributorServiceBatdReviser} from "@app/shared/models/contributor-service-batd-reviser.model";

@Component({
    selector: 'lcms-contributor-service-batd-editor-dialog',
    templateUrl: './contributor-service-batd-editor.dialog.html'
})

export class ContributorServiceBatdEditorDialog implements OnInit, OnDestroy {
    editorForm: FormGroup;
    @ViewChild("dlg", {static: true}) dialog!: Dialog;
    @Input() showDialog: boolean = false;
    @Input() contributorService!: ContributorService | null;
    @Output() onReviseBatd: EventEmitter<ContributorServiceBatdReviser> = new EventEmitter<ContributorServiceBatdReviser>();
    @Output() hideDialog: EventEmitter<boolean> = new EventEmitter<boolean>();

    constructor(public fb: FormBuilder) {
        this.editorForm = this.fb.group({
            affinLoan: [false, Validators.required],
            governmentDebt: [false, Validators.required],
            affinLoanAmount: [0.00, Validators.required],
            governmentDebtAmount: [0.00, Validators.required],
            verifiedDays: [0, Validators.required],
            unverifiedDays: [0, Validators.required],
            dischargeCode: [null, Validators.required],
            eosCode: [null, Validators.required],
        });
    }

    ngOnInit() {
    }

    doUpdate() {
        const value: ContributorServiceBatdReviser = {
            ...this.contributorService,
            ...this.editorForm.value
        };
        this.onReviseBatd.emit(value);
        this.hide();
    }

    show() {
        if (this.contributorService) {
            this.editorForm.patchValue(this.contributorService);
        } else {
            this.editorForm.reset();
        }
    }

    hide() {
        this.editorForm.reset();
        this.showDialog = false;
        this.hideDialog.emit(this.showDialog);
    }

    ngOnDestroy() {
        this.onReviseBatd.unsubscribe();
    }
}
