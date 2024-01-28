import {Component, EventEmitter, Input, OnDestroy, OnInit, Output, ViewChild} from '@angular/core';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {Dialog} from 'primeng/dialog';
import {UntilDestroy} from '@ngneat/until-destroy';
import {Store} from '@ngrx/store';
import {HajjWithdrawalDocument} from "@app/shared/models/hajj-withdrawal-document.model";

@UntilDestroy()
@Component({
    selector: 'lcms-hajj-withdrawal-document-uploader-dialog',
    templateUrl: './hajj-withdrawal-document-uploader.dialog.html'
})

export class HajjWithdrawalDocumentUploaderDialog implements OnInit, OnDestroy {

    editorForm: FormGroup;
    @ViewChild('dlg', {static: true}) dialog!: Dialog;
    @Input() showDialog: boolean = false;
    @Output() upload: EventEmitter<HajjWithdrawalDocument> = new EventEmitter<HajjWithdrawalDocument>();
    @Output() hideDialog: EventEmitter<boolean> = new EventEmitter<boolean>();
    hajjWithdrawalDocument: HajjWithdrawalDocument | null;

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
