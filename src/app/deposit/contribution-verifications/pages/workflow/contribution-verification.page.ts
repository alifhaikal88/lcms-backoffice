import {AfterViewInit, ChangeDetectorRef, Component, Input, OnDestroy, OnInit} from '@angular/core';
import {Observable} from 'rxjs';
import {ConfirmationService, MenuItem} from 'primeng/api';
import {Location} from '@angular/common';
import {AppState} from '@app/core/core.state';
import {select, Store} from '@ngrx/store';
import {FormBuilder, FormGroup} from '@angular/forms';
import {Router} from '@angular/router';
import {
    ContributionVerification,
    ContributionVerificationTaskSummary
} from '@app/shared/models/contribution-verification.model';
import {DepositService} from '@app/services/deposit.service';
import {UntilDestroy} from '@ngneat/until-destroy';
import {TaskQuerier} from '@app/shared/models/task-querier.model';
import {ContributionVerificationTransaction} from "@app/shared/models/contribution-verification-transaction.model";
import {
    selectContributionVerificationTransactions
} from "@app/deposit/contribution-verifications/store/contribution-verification.selector";
import {
    linkContributionVerificationAction,
    postContributionVerificationAction,
    recalculateContributionVerificationAction,
    unlinkContributionVerificationAction,
    updateContributionVerificationAction
} from "@app/deposit/contribution-verifications/store/contribution-verification.action";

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
    states: any[] = [];

    constructor(public confirmationService: ConfirmationService,
                public depositService: DepositService,
                public fb: FormBuilder,
                public store: Store<AppState>,
                public cdr: ChangeDetectorRef,
                public location: Location,
                public router: Router) {
        this.contributionVerification = null;
        this.contributionVerificationTransactions$ = this.store.pipe(select(selectContributionVerificationTransactions));
        this.states = [
            {status: 'DRAFT', current: false},
            {status: 'VALIDATE', current: false},
            {status: 'VERIFY', current: true},
            {status: 'CHECK', current: false},
            {status: 'APPROVE', current: false}
        ];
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

    link() {
        this.store.dispatch(linkContributionVerificationAction(this.contributionVerification));
    }

    unlink() {
        this.store.dispatch(unlinkContributionVerificationAction(this.contributionVerification));
    }

    recalculate() {
        this.store.dispatch(recalculateContributionVerificationAction(this.contributionVerification));
    }

    post() {
        this.store.dispatch(postContributionVerificationAction(this.contributionVerification));
    }

    ngAfterViewInit() {
    }

    ngOnDestroy() {
    }
}

