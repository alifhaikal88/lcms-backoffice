import {Component, EventEmitter, Input, OnDestroy, OnInit, Output, ViewChild} from '@angular/core';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {Dialog} from 'primeng/dialog';
import {Partner} from '@app/shared/models/partner.model';

@Component({
    selector: 'lcms-partner-editor-dialog',
    templateUrl: './partner-editor.dialog.html'
})

export class PartnerEditorDialog implements OnInit, OnDestroy {

    editorForm: FormGroup;
    @ViewChild('dlg', {static: true}) dialog: Dialog;
    @Input() showDialog: boolean;
    @Input() partner: Partner;
    @Output() update: EventEmitter<Partner> = new EventEmitter<Partner>();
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
        const value: Partner = {
            ...this.partner,
            ...this.editorForm.value
        };
        this.update.emit(value);
        this.hide();
    }


    show() {
        this.editorForm.patchValue(this.partner);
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
