import {Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChange, ViewChild} from "@angular/core";
import {Store} from "@ngrx/store";
import {ConfirmationService} from "primeng/api";
import {FormBuilder, FormGroup} from "@angular/forms";
import {FileUpload} from "primeng/fileupload";
import {MetaObject} from "@app/shared/models/meta-object.model";
import {Attachment, initAttachment} from "@app/storage/models/attachment.model";
import {findPagedAttachmentsAction} from "@app/storage/store";
import {WithdrawalDocument, WithdrawalDocumentResult} from "@app/shared/models/withdrawal-document.model";

@Component({
    selector: 'lcms-withdrawal-document-list',
    templateUrl: './withdrawal-document-attachment-list.component.html',
})

export class WithdrawalDocumentAttachmentListComponent implements OnInit, OnChanges {

    @Input() metaObject: MetaObject;
    @Input() readonly: boolean = false;
    @Input() withdrawalDocuments: WithdrawalDocument[];
    selectedWithdrawalDocument: WithdrawalDocument;

    totalRecords: number;
    cols = [
        {field: 'name', header: 'Name', style: {width: '10%'}},
        {field: 'action', header: 'Action', style: {width: '10%'}},
    ];

    showUploadErrorMsg: boolean = false;
    uploadErrorMsg: string = '';
    showUploadSuccessMsg: boolean = false;
    uploadSuccessMsg: string = 'Attachment Uploaded';
    isUploading: boolean = false;
    showAttachmentDialog: boolean;
    uploadEditorForm: FormGroup;
    objectToRevoke = [];
    @ViewChild('fileUpload') fileUpload: FileUpload;
    @Output() onUploaded: EventEmitter<boolean> = new EventEmitter<boolean>();
    @Output() onUpload: EventEmitter<File> = new EventEmitter<File>();
    @Output() onLoaded: EventEmitter<WithdrawalDocumentResult> = new EventEmitter<WithdrawalDocumentResult>();
    @Output() doUpload: EventEmitter<Attachment> = new EventEmitter<Attachment>();

    constructor(private store: Store<any>,
                private fb: FormBuilder,
                private confirmationService: ConfirmationService) {
    }

    ngOnInit() {

        // this.store.pipe(
        //     select(selectAttachments),
        //     untilDestroyed(this),
        // ).subscribe(result => {
        //     this.totalRecords = result.totalSize;
        //     this.onLoaded.emit(result);
        // });

        this.uploadEditorForm = this.fb.group({
            description: [null],
            metaObject: [null],
        });
        this.showUploadErrorMsg = false;
        this.showUploadSuccessMsg = false;

    }

    ngOnChanges(changes: { [propName: string]: SimpleChange }) {
        // const change = changes['metaObject'] as SimpleChange;
        // if (change && change.currentValue && change.currentValue.id) {
        //     this.loadAttachment();
        //     this.destroyURL();
        // }
    }

    loadAttachment() {
        if (this.metaObject) {

            this.store.dispatch(findPagedAttachmentsAction({
                metaObject: this.metaObject,
                filter: '',
                pagingConfig: {
                    page: 1,
                    limit: 999,
                }
            }))
        }
    }

    openFile(attachment: WithdrawalDocument) {
        if (attachment.mimeType && attachment.mimeType == 'application/pdf') {

            var byteArray = this.stringToByteArray(attachment.imageBase64);

            var file = new Blob([byteArray], {type: attachment.mimeType});
            var fileURL = URL.createObjectURL(file);
            window.open(fileURL);

            this.objectToRevoke.push(fileURL);
        }
    }

    destroyURL() {
        for (let any of this.objectToRevoke) {
            URL.revokeObjectURL(any);
        }
        this.objectToRevoke = [];
    }

    ngOnDestroy() {
    }

    showDialog() {
        this.showAttachmentDialog = true;
    }

    downloadFile(attachment: WithdrawalDocument) {
        // if (attachment.mimeType && attachment.mimeType == 'application/pdf') {
        //
        //     var byteArray = this.stringToByteArray(attachment.imageBase64);
        //
        //     var file = new Blob([byteArray], {type: attachment.mimeType});
        //     var fileURL = URL.createObjectURL(file);
        //     window.open(fileURL);
        //
        //     URL.revokeObjectURL(fileURL);
        //
        // } else {
        //     const link = document.createElement('a');
        //     link.href = 'data:' + attachment.mimeType + ';base64,' + attachment.imageBase64;
        //     link.download = attachment.name;
        //     link.click();
        // }
    }

    private stringToByteArray(base64: string): Uint8Array {
        var byteCharacters = atob(base64);
        var byteNumbers = new Array(byteCharacters.length);
        for (var i = 0; i < byteCharacters.length; i++) {
            byteNumbers[i] = byteCharacters.charCodeAt(i);
        }
        return new Uint8Array(byteNumbers);
    }

    deleteFile(attachment: WithdrawalDocument) {
        // this.confirmationService.confirm({
        //     message: 'Anda pasti untuk menghapuskan lampiran ini?',
        //     acceptLabel: 'Ya',
        //     rejectLabel: 'Tidak',
        //     key: 'removeAttachmentConfirmDialog',
        //     accept: () => {
        //         this.store.dispatch(
        //             removeAttachmentAction( {
        //                 metaObject: this.metaObject,
        //                 attachment: attachment,
        //             })
        //         );
        //     }
        // });
    }


    // upload dialog
    onHideUploadDialog() {
        this.showAttachmentDialog = false;
        this.doClearUploadDialog();
    }

    onShowUploadDialog() {
        this.doClearUploadDialog();
    }

    onSelectFile() {
        this.doClearUploadDialog();
    }

    doClearUploadDialog() {
        this.showUploadErrorMsg = false;
        this.showUploadSuccessMsg = false;
        this.uploadEditorForm.reset();
        this.fileUpload.clear();
    }

    onFileSelected(event: any) {
        this.showUploadErrorMsg = false
        if (event.currentFiles.length == 0) {
            this.showUploadErrorMsg = true
            this.uploadErrorMsg = 'Fail gagal dibaca. Had saiz maximum adalah 10mb'
        }
    }

    saveItem() {
        if (this.fileUpload.files.length == 0) {
            this.showUploadErrorMsg = true
            this.uploadErrorMsg = 'Sila pilih fail'
            return;
        }

        var attachment: Attachment = initAttachment;
        attachment.file = this.fileUpload.files[0];
        let description = this.uploadEditorForm.value.description;
        if (!description) {
            description = 'Dokumen Sokongan'
        }
        attachment.attachmentDescription = description;

        this.doUpload.emit(attachment)
        this.onHideUploadDialog();
    }
}
