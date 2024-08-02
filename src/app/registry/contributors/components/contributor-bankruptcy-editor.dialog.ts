import {Component, EventEmitter, Input, OnDestroy, OnInit, Output, ViewChild} from '@angular/core';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {Dialog} from 'primeng/dialog';
import {ContributorService} from "@app/shared/models/contributor-service.model";
import {ContributorServiceServiceDeclarationReviser} from "@app/shared/models/contributor-service-service-declaration-reviser.model";

@Component({
    selector: 'lcms-contributor-bankruptcy-editor-dialog',
    templateUrl: './contributor-bankruptcy-editor.dialog.html'
})

export class ContributorBankruptcyEditorDialog implements OnInit, OnDestroy {
    editorForm: FormGroup;
    @ViewChild("dlg", {static: true}) dialog!: Dialog;
    @Input() showDialog: boolean = false;
    @Input() contributorService!: ContributorService | null;
    @Output() onReviseBatd: EventEmitter<ContributorServiceServiceDeclarationReviser> = new EventEmitter<ContributorServiceServiceDeclarationReviser>();
    @Output() hideDialog: EventEmitter<boolean> = new EventEmitter<boolean>();

    constructor(public fb: FormBuilder) {
        this.editorForm = this.fb.group({
            bankruptcyStatus: [false, Validators.required],
            bankruptcyDeclaredDate: [null, Validators.required],
            bankruptcyDischargedDate: [null, Validators.required],
        });
    }

    ngOnInit() {
    }

    doUpdate() {
        const value: ContributorServiceServiceDeclarationReviser = {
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
