import {AfterViewInit, ChangeDetectorRef, Component, Input, OnDestroy, OnInit} from '@angular/core';
import {Observable} from 'rxjs';
import {ConfirmationService, MenuItem} from 'primeng/api';
import {Location} from '@angular/common';
import {AppState} from '@app/core/core.state';
import {select, Store} from '@ngrx/store';
import {FormBuilder, FormGroup} from '@angular/forms';
import {Router} from '@angular/router';
import {
    ContributionRejection,
    ContributionRejectionTaskSummary
} from '@app/shared/models/contribution-rejection.model';
import {DepositService} from '@app/services/deposit.service';
import {UntilDestroy} from '@ngneat/until-destroy';
import {TaskQuerier} from '@app/shared/models/task-querier.model';
import {ContributionRejectionTransaction} from "@app/shared/models/contribution-rejection-transaction.model";
import {
    selectContributionRejectionTransactions
} from "@app/deposit/contribution-rejections/store/contribution-rejection.selector";
import {
    updateContributionRejectionAction
} from "@app/deposit/contribution-rejections/store/contribution-rejection.action";
import {ContributionRejectionItem} from "@app/shared/models/contribution-rejection-item.model";

@UntilDestroy()
@Component({
    selector: 'lcms-contribution-rejection-page',
    template: ''
})
export class ContributionRejectionPage implements OnInit, OnDestroy, AfterViewInit {
    @Input() contributionRejectionTask!: ContributionRejectionTaskSummary;
    mainForm: FormGroup;
    totalAmount = 0;
    contributionRejection$!: Observable<ContributionRejection>;
    contributionRejection: ContributionRejection | null;
    contributionRejectionItems$!: Observable<ContributionRejectionItem[]>;
    contributionRejectionTransactions$!: Observable<ContributionRejectionTransaction[]>;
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
        this.contributionRejection = null;
        this.contributionRejectionTransactions$ = this.store.pipe(select(selectContributionRejectionTransactions));
    }

    ngOnInit() {
    }

    queryTask(val: TaskQuerier) {
        // this.store.dispatch(
        //     queryContributionRejectionTaskAction({
        //         taskId: this.ContributionRejectionTask.taskId,
        //         body: {queryComment: val.queryComment, flowStateCandidate: val.flowStateCandidate}
        //     })
        // );
    }


    // handleUploadOtherFile(event: any) {
    //     let file = event.files[0];
    //     this.depositService.uploadOtherFile(this.ContributionRejectionTask.referenceNo, file)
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
    //     this.depositService.downloadAttachementFile(this.ContributionRejectionTask.referenceNo, filename);
    // }


    showEditorDialog() {
        this.displayEditorDialog = true;
    }

    hideEditorDialog() {
        this.displayEditorDialog = false;
    }


    onUpdate(rejection: ContributionRejection) {
        this.confirmationService.confirm({
            message: 'Are sure you want to perform this action?',
            header: 'Confirm',
            icon: 'pi pi-exclamation-triangle',
            accept: () => {
                this.store.dispatch(updateContributionRejectionAction(rejection));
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
        this.router.navigate(['deposit/contribution-rejections/inbox/assigned']);
    }

    ngAfterViewInit() {
    }

    ngOnDestroy() {
    }
}

