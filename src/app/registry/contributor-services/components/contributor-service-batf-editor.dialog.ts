import {Component, EventEmitter, Input, OnDestroy, OnInit, Output, ViewChild} from '@angular/core';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {Dialog} from 'primeng/dialog';
import {ContributorService} from "@app/shared/models/contributor-service.model";
import {ContributorServiceBatfReviser} from "@app/shared/models/contributor-service-batf-reviser.model";

@Component({
    selector: 'lcms-contributor-service-batf-editor-dialog',
    templateUrl: './contributor-service-batf-editor.dialog.html'
})

export class ContributorServiceBatfEditorDialog implements OnInit, OnDestroy {

    editorForm: FormGroup;
    @ViewChild("dlg", {static: true}) dialog!: Dialog;
    @Input() showDialog: boolean = false;
    @Input() contributorService!: ContributorService | null;
    @Output() onReviseBatf: EventEmitter<ContributorServiceBatfReviser> = new EventEmitter<ContributorServiceBatfReviser>();
    @Output() hideDialog: EventEmitter<boolean> = new EventEmitter<boolean>();

    constructor(public fb: FormBuilder) {
        this.editorForm = this.fb.group({
            unfit: [false, Validators.required],
        });
    }

    ngOnInit() {
    }

    doUpdate() {
        const value: ContributorServiceBatfReviser = {
            ...this.contributorService,
            ...this.editorForm.value
        };
        this.onReviseBatf.emit(value);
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
        this.onReviseBatf.unsubscribe();
    }
}
