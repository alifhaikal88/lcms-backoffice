import {Component, EventEmitter, Input, OnDestroy, OnInit, Output, ViewChild} from '@angular/core';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {Dialog} from 'primeng/dialog';
import {ContributorService} from "@app/shared/models/contributor-service.model";
import {ContributorServiceServiceDeclarationReviser} from "@app/shared/models/contributor-service-service-declaration-reviser.model";

@Component({
    selector: 'lcms-contributor-service-service-declaration-editor-dialog',
    templateUrl: './contributor-service-service-declaration-editor.dialog.html'
})

export class ContributorServiceServiceDeclarationEditorDialog implements OnInit, OnDestroy {
    editorForm: FormGroup;
    @ViewChild("dlg", {static: true}) dialog!: Dialog;
    @Input() showDialog: boolean = false;
    @Input() contributorService!: ContributorService | null;
    @Output() onRevise: EventEmitter<ContributorServiceServiceDeclarationReviser> = new EventEmitter<ContributorServiceServiceDeclarationReviser>();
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
        const value: ContributorServiceServiceDeclarationReviser = {
            ...this.contributorService,
            ...this.editorForm.value
        };
        this.onRevise.emit(value);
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
        this.onRevise.unsubscribe();
    }
}
