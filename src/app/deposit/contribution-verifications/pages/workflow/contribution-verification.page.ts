import {
    AfterViewInit,
    ChangeDetectorRef,
    Component,
    ElementRef,
    Input,
    OnDestroy,
    OnInit, SimpleChange,
    ViewChild
} from '@angular/core';
import {Observable} from 'rxjs';
import {ConfirmationService, MenuItem} from 'primeng/api';
import {Location} from '@angular/common';
import {AppState} from '@app/core/core.state';
import {select, Store} from '@ngrx/store';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {Router} from '@angular/router';
import {FileUpload} from 'primeng/fileupload';
import {
    ContributionVerification,
    ContributionVerificationTaskSummary,
    initContributionVerification
} from '@app/shared/models/contribution-verification.model';
import {DepositService} from '@app/services/deposit.service';
import {UntilDestroy, untilDestroyed} from '@ngneat/until-destroy';
import {TaskQuerier} from '@app/shared/models/task-querier.model';
import {ContributionVerificationTransaction} from "@app/shared/models/contribution-verification-transaction.model";
import {
    selectContributionVerificationTransactions
} from "@app/deposit/contribution-verifications/store/contributor-verification.selector";
import {
    updateContributionVerificationAction
} from "@app/deposit/contribution-verifications/store/contributor-verification.action";

@UntilDestroy()
@Component({
    selector: 'lcms-contribution-verification-page',
    template: ''
})
export class ContributionVerificationPage implements OnInit, OnDestroy, AfterViewInit {
    @Input() contributionVerificationTask!: ContributionVerificationTaskSummary;
    mainForm: FormGroup;
    totalAmount = 0;
    contributionVerification$!: Observable<ContributionVerification>;
    contributionVerification: ContributionVerification | null;
    contributionVerificationTransactions$!: Observable<ContributionVerificationTransaction[]>;
    displayEditorDialog = false;
    displayEntryEditorDialog = false;
    displayAboutDialog = false;
    displayRemoveDialog = false;
    displayQueryDialog = false;
    actionMenuItems: MenuItem[] = [];
    printMenuItems: MenuItem[] = [];

    constructor(public confirmationService: ConfirmationService,
                public depositService: DepositService,
                public fb: FormBuilder,
                public store: Store<AppState>,
                public cdr: ChangeDetectorRef,
                public location: Location,
                public router: Router) {
        this.contributionVerification = null;
        this.contributionVerificationTransactions$ = this.store.pipe(select(selectContributionVerificationTransactions));
    }

    ngOnInit() {
    }

    queryTask(val: TaskQuerier) {
        // this.store.dispatch(
        //     queryContributionVerificationTaskAction({
        //         taskId: this.ContributionVerificationTask.taskId,
        //         body: {queryComment: val.queryComment, flowStateCandidate: val.flowStateCandidate}
        //     })
        // );
    }


    // handleUploadOtherFile(event: any) {
    //     let file = event.files[0];
    //     this.depositService.uploadOtherFile(this.ContributionVerificationTask.referenceNo, file)
    //         .toPromise()
    //         .then(value => {
    //             this.mainForm.patchValue({otherFile: value.filename});
    //             this.uploader4.clear();
    //         })
    //         .catch(err => {
    //             this.store.dispatch(new ToastErrorOpen({
    //                 detail: `Upload error`
    //             }));
    //         });
    // }

    // downloadFile(filename: string) {
    //     this.depositService.downloadAttachementFile(this.ContributionVerificationTask.referenceNo, filename);
    // }


    showEditorDialog() {
        this.displayEditorDialog = true;
    }

    hideEditorDialog() {
        this.displayEditorDialog = false;
    }


    onUpdate(verification: ContributionVerification) {
        this.confirmationService.confirm({
            message: 'Are sure you want to perform this action?',
            header: 'Confirm',
            icon: 'pi pi-exclamation-triangle',
            accept: () => {
                this.store.dispatch(updateContributionVerificationAction(verification));
            }
        });
    }


    showAboutDialog() {
        this.displayAboutDialog = true;
    }

    hideAboutDialog() {
        this.displayAboutDialog = false;
    }

    showRemoveDialog() {
        this.displayRemoveDialog = true;
    }

    hideRemoveDialog() {
        this.displayRemoveDialog = false;
    }

    showQueryDialog() {
        this.displayQueryDialog = true;
    }

    hideQueryDialog() {
        this.displayQueryDialog = false;
    }

    goBack() {
        this.location.back();
    }

    back() {
        this.router.navigate(['deposit/contribution-verifications/inbox/assigned']);
    }

    ngAfterViewInit() {
    }

    ngOnDestroy() {
    }
}

