import {Component, EventEmitter, Input, OnDestroy, OnInit, Output, ViewChild} from '@angular/core';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {Dialog} from 'primeng/dialog';
import {ContributorService} from "@app/shared/models/contributor-service.model";
import {ContributorServiceHealthDeclarationReviser} from "@app/shared/models/contributor-service-health-declaration-reviser.model";

@Component({
    selector: 'lcms-contributor-service-health-declaration-editor-dialog',
    templateUrl: './contributor-service-health-declaration-editor.dialog.html'
})

export class ContributorServiceHealthDeclarationEditorDialog implements OnInit, OnDestroy {

    editorForm: FormGroup;
    @ViewChild("dlg", {static: true}) dialog!: Dialog;
    @Input() showDialog: boolean = false;
    @Input() contributorService!: ContributorService | null;
    @Output() onRevise: EventEmitter<ContributorServiceHealthDeclarationReviser> = new EventEmitter<ContributorServiceHealthDeclarationReviser>();
    @Output() hideDialog: EventEmitter<boolean> = new EventEmitter<boolean>();

    constructor(public fb: FormBuilder) {
        this.editorForm = this.fb.group({
            unfit: [false, Validators.required],
        });
    }

    ngOnInit() {
    }

    doUpdate() {
        const value: ContributorServiceHealthDeclarationReviser = {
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
