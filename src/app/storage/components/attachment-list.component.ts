import {Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChange, ViewChild} from "@angular/core";
import {select, Store} from "@ngrx/store";
import {ConfirmationService} from "primeng/api";
import {FormBuilder, FormGroup} from "@angular/forms";
import {FileUpload} from "primeng/fileupload";
import {MetaObject} from "@app/shared/models/meta-object.model";
import {Observable} from "rxjs";
import {Attachment, AttachmentResult, initAttachment} from "@app/storage/models/attachment.model";
import {selectAttachments} from "@app/storage/store/storage.selector";
import {addAttachmentAction, findPagedAttachmentsAction, removeAttachmentAction} from "@app/storage/store";

@Component({
    selector: 'icoms-attachment-list',
    template: `
        <div class="ui-button-toolbar-mb" *ngIf="!readonly">
            <button (click)="showDialog()"
                    [label]="'Upload New'"
                    icon="pi pi-plus"
                    pButton
                    type="button">
            </button>
        </div>
        <p-table
            #attachmentList
            [columns]="cols"
            [value]="(selectAttachments$ | async)?.data"
            [dataKey]="'id'"
            [selectionMode]="'single'"
            [lazy]="false"
            [totalRecords]="(selectAttachments$ | async)?.totalSize"
            [(selection)]="selectedItem">
            <ng-template pTemplate="header" let-columns>
                <tr>
                    <th *ngFor="let col of columns" [ngStyle]="col.style">{{col.header}}</th>
                </tr>
            </ng-template>
            <ng-template pTemplate="body" let-rowData>
                <tr [pSelectableRow]="rowData">
                    <td>
                        {{rowData?.attachmentDescription}}
                    </td>
                    <td class="text-center">
                        <button (click)="downloadFile(rowData)"
                                [style.height]="'2.0em'"
                                [style.width]="'2.0em'"
                                icon="pi pi-download"
                                pButton
                                pTooltip="Download"></button>
                        <button (click)="openFile(rowData)" *ngIf="rowData?.mimeType == 'application/pdf'"
                                [style.height]="'2.0em'"
                                [style.width]="'2.0em'"
                                icon="pi pi-file-o"
                                pButton
                                pTooltip="Papar Lampiran"></button>
                        <button (click)="deleteFile(rowData)" *ngIf="!readonly"
                                [style.height]="'2.0em'"
                                [style.width]="'2.0em'"
                                class="p-button-danger"
                                icon="pi pi-times"
                                pButton
                                pTooltip="Delete"></button>
                    </td>
                </tr>
            </ng-template>
            <ng-template pTemplate="emptymessage" let-columns>
                <tr>
                    <td [attr.colspan]="columns.length">
                        No record
                    </td>
                </tr>
            </ng-template>
            <ng-template pTemplate="summary">
                    <span class="right">
                        Showing {{totalRecords < 1 ? 0 : attachmentList.first + 1}} to
                        {{totalRecords > 0 ? ((attachmentList.rows + attachmentList.first) <= totalRecords ? (attachmentList.rows + attachmentList.first) :
                        totalRecords) : 0}} of {{totalRecords ? totalRecords : 0}} records
                    </span>
            </ng-template>
        </p-table>
        <p-dialog #attachmentEditorDialog
                  (onHide)="onHideUploadDialog()"
                  (onShow)="onShowUploadDialog()"
                  [(visible)]="showAttachmentDialog"
                  [blockScroll]="true"
                  [contentStyle]="{'overflow':'visible'}"
                  [focusOnShow]="false"
                  [modal]="true"
                  [responsive]="true"
                  [style]="{width: '600px'}"
                  header="Supporting Document Upload"
                  showEffect="fade">
            <ng-container [formGroup]="uploadEditorForm">
                <p-message *ngIf="showUploadErrorMsg" severity="error" text="{{uploadErrorMsg}}"></p-message>
                <p-message *ngIf="showUploadSuccessMsg" severity="success" text="{{uploadSuccessMsg}}"></p-message>

                <div class="ui-g p-fluid">
                    <div class="ui-g-12">
                        <div class="ui-g-1">
                            <label class="required" for="description">Description</label>
                        </div>
                        <div class="col-12 md:col-12">
                            <input
                                formControlName="description"
                                placeholder="Add supporting documents description"
                                id="description"
                                pInputText
                                type="text"/>
                        </div>
                    </div>
                    <div class="ui-g-12">
                        <p-fileUpload #fileUpload
                                      [customUpload]="true"
                                      (onSelect)="onFileSelected($event)"
                                      [multiple]="false"
                                      cancelLabel="Cancel"
                                      chooseLabel="Select File"
                                      [maxFileSize]=10000000
                                      mode="basic"
                                      name="files"
                                      uploadLabel="Upload">
                        </p-fileUpload>
                    </div>
                </div>
            </ng-container>
            <p-footer>
                <div class="ui-dialog-buttonpane ui-helper-clearfix">
                    <button (click)="saveItem()" [disabled]="!uploadEditorForm.valid" [label]="'Save'"
                            icon="fa fa-check"
                            pButton
                            type="button"></button>
                </div>
            </p-footer>
        </p-dialog>
        <p-confirmDialog header="Confirmation" icon="pi pi-exclamation-triangle" key="removeAttachmentConfirmDialog"
                         width="425"></p-confirmDialog>
    `
})

export class AttachmentListComponent implements OnInit, OnChanges {

    @Input() metaObject: MetaObject;
    @Input() readonly: boolean = false;
    selectAttachments$: Observable<AttachmentResult>;
    selectedItem: Attachment;

    totalRecords: number;
    cols = [
        {field: 'description', header: 'Description', style: {width: '70%'}},
        {field: 'action', header: '', style: {width: '30%'}},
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
    @Output() onLoaded: EventEmitter<AttachmentResult> = new EventEmitter<AttachmentResult>();

    constructor(private store: Store<any>,
                private fb: FormBuilder,
                private confirmationService: ConfirmationService) {
    }

    ngOnInit() {
        this.selectAttachments$ = this.store.pipe(select(selectAttachments));

        this.selectAttachments$.subscribe(result => {
            this.totalRecords = result.totalSize;
            this.onLoaded.emit(result);
        });

        // this.store.pipe(
        //     select(selectAttachments),
        //     untilDestroyed(this),
        // ).subscribe(result => {
        //     console.log('6')
        //     console.log(result)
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
        const change = changes['metaObject'] as SimpleChange;
        if (change && change.currentValue && change.currentValue.id) {
            this.loadAttachment();
            this.destroyURL();
        }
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

    openFile(attachment: Attachment) {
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
        // this.store.dispatch(new ResetInvoiAttachmentAction());
        //  do not remove this
    }

    showDialog() {
        this.showAttachmentDialog = true;
    }

    downloadFile(attachment: Attachment) {
        if (attachment.mimeType && attachment.mimeType == 'application/pdf') {

            var byteArray = this.stringToByteArray(attachment.imageBase64);

            var file = new Blob([byteArray], {type: attachment.mimeType});
            var fileURL = URL.createObjectURL(file);
            window.open(fileURL);

            URL.revokeObjectURL(fileURL);

        } else {
            const link = document.createElement('a');
            link.href = 'data:' + attachment.mimeType + ';base64,' + attachment.imageBase64;
            link.download = attachment.fileName;
            link.click();
        }
    }

    deleteFile(attachment: Attachment) {
        this.confirmationService.confirm({
            message: 'Are you sure to remove this document?',
            acceptLabel: 'Yes',
            rejectLabel: 'No',
            key: 'removeAttachmentConfirmDialog',
            accept: () => {
                this.store.dispatch(
                    removeAttachmentAction({
                        metaObject: this.metaObject,
                        attachment: attachment,
                    })
                );
            }
        });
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

        this.store.dispatch(
            addAttachmentAction({
                metaObject: this.metaObject,
                attachment: attachment
            })
        );

        this.onHideUploadDialog();
    }

    private stringToByteArray(base64: string): Uint8Array {
        var byteCharacters = atob(base64);
        var byteNumbers = new Array(byteCharacters.length);
        for (var i = 0; i < byteCharacters.length; i++) {
            byteNumbers[i] = byteCharacters.charCodeAt(i);
        }
        return new Uint8Array(byteNumbers);
    }
}
