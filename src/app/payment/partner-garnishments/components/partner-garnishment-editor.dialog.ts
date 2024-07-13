import {Component, EventEmitter, Input, OnDestroy, OnInit, Output, ViewChild} from '@angular/core';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {Dialog} from 'primeng/dialog';
import {PartnerGarnishment} from "@app/shared/models/partner-garnishment.model";

@Component({
    selector: 'lcms-partner-garnishment-editor-dialog',
    templateUrl: './partner-garnishment-editor.dialog.html'
})

export class PartnerGarnishmentEditorDialog implements OnInit, OnDestroy {

    editorForm: FormGroup;
    @ViewChild("dlg", {static: true}) dialog!: Dialog;
    @Input() showDialog: boolean = false;
    @Input() partnerGarnishment!: PartnerGarnishment | null;

    @Output() update: EventEmitter<PartnerGarnishment> = new EventEmitter<PartnerGarnishment>();
    @Output() hideDialog: EventEmitter<boolean> = new EventEmitter<boolean>();

    constructor(public fb: FormBuilder) {
        this.editorForm = this.fb.group({
            description: [null, Validators.required],
        });
    }

    ngOnInit() {
    }

    doUpdate() {
        const value: PartnerGarnishment = {
            ...this.partnerGarnishment,
            ...this.editorForm.value
        };
        this.update.emit(value);
        this.hide();
    }

    show() {
        if (this.partnerGarnishment) {
            this.editorForm.patchValue(this.partnerGarnishment);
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
        this.update.unsubscribe();
    }
}
