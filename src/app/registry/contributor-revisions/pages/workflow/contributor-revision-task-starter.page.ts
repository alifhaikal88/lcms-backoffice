import {Component, OnInit, ViewChild} from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import {Store} from '@ngrx/store';
import {AppState} from '@app/core/core.state';
import {FormBuilder, FormGroup, Validators} from "@angular/forms";
import {ContributorRevisionSingleTaskStarter} from "@app/shared/models/contributor-revision-task-starter.model";
import {
    downloadContributorRevisionTemplateAction,
    startBundleContributorRevisionTaskAction,
    startSingleContributorRevisionTaskAction
} from "@app/registry/contributor-revisions/store/contributor-revision.action";
import {FileUpload} from "primeng/fileupload";

@Component({
    selector: 'lcms-contributor-revision-task-starter-page',
    templateUrl: './contributor-revision-task-starter.page.html'
})

export class ContributorRevisionTaskStarterPage implements OnInit {

    singleStartForm: FormGroup;
    bundleStartForm: FormGroup;
    @ViewChild('fileUpload') fileUpload: FileUpload;

    constructor(public route: ActivatedRoute,
                public fb: FormBuilder,
                public store: Store<AppState>) {
        this.singleStartForm = this.fb.group({
            militaryNo: [null, Validators.required],
            revisionType: [null, Validators.required],
            dormantCode: [null, Validators.required],
        });
        this.bundleStartForm = this.fb.group({
            militaryNo: [null, Validators.required],
            revisionType: [null, Validators.required],
            dormantCode: [null, Validators.required],
        });

    }

    ngOnInit(): void {
    }

    doSingleDraft() {
        const value: ContributorRevisionSingleTaskStarter = {
            ...this.singleStartForm.value
        };
        this.store.dispatch(startSingleContributorRevisionTaskAction(value));
    }

    doBundleDraft() {
        this.store.dispatch(startBundleContributorRevisionTaskAction({
            file: this.fileUpload.files[0]
        }));
        // if (this.fileUpload.files.length === 0) {
        // this.showUploadErrorMsg = true;
        // this.uploadErrorMsg = 'Choose file';
        // return;
        // }
    }

    downloadTemplate() {
        this.store.dispatch(downloadContributorRevisionTemplateAction());
    }

    onHandleFileUpload(file: File) {
        console.log('File uploaded:', file);
        this.store.dispatch(startBundleContributorRevisionTaskAction({
            file: file
        }))
    }
}
