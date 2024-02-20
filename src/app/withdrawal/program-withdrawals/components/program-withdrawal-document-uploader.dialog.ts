import {Component, EventEmitter, Input, OnDestroy, OnInit, Output, ViewChild} from '@angular/core';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {Dialog} from 'primeng/dialog';
import {UntilDestroy} from '@ngneat/until-destroy';
import {Store} from '@ngrx/store';
import {ProgramWithdrawalDocument} from "@app/shared/models/program-withdrawal-document.model";

@UntilDestroy()
@Component({
    selector: 'lcms-program-withdrawal-document-uploader-dialog',
    templateUrl: './program-withdrawal-document-uploader.dialog'
})

export class ProgramWithdrawalDocumentUploaderDialog implements OnInit, OnDestroy {

    editorForm: FormGroup;
    @ViewChild('dlg', {static: true}) dialog!: Dialog;
    @Input() showDialog: boolean = false;
    @Output() upload: EventEmitter<ProgramWithdrawalDocument> = new EventEmitter<ProgramWithdrawalDocument>();
    @Output() hideDialog: EventEmitter<boolean> = new EventEmitter<boolean>();
    programWithdrawalDocument: ProgramWithdrawalDocument | null;

    constructor(public fb: FormBuilder,
                private store: Store<any>) {
        this.editorForm = this.fb.group({});
    }

    ngOnInit() {
    }

    show() {
    }

    onSelectFile() {

    }

    handleUpload(event: any) {
        this.upload.emit(event.files[0]);
        console.warn(`event.files[0]`, event.files[0]);
        this.hide();
    }

    hide() {
        this.editorForm.reset();
        this.showDialog = false;
        this.hideDialog.emit(this.showDialog);
    }


    ngOnDestroy() {
        this.upload.unsubscribe();
    }
}
