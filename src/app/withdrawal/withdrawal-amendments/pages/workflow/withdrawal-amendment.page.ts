import {AfterViewInit, ChangeDetectorRef, Component, Input, OnDestroy, OnInit} from '@angular/core';
import {Observable} from 'rxjs';
import {ConfirmationService, MenuItem} from 'primeng/api';
import {Location} from '@angular/common';
import {AppState} from '@app/core/core.state';
import {select, Store} from '@ngrx/store';
import {FormBuilder, FormGroup} from '@angular/forms';
import {Router} from '@angular/router';
import {WithdrawalAmendment, WithdrawalAmendmentTaskSummary} from '@app/shared/models/withdrawal-amendment.model';
import {WithdrawalService} from '@app/services/withdrawal.service';
import {UntilDestroy} from '@ngneat/until-destroy';
import {TaskQuerier} from '@app/shared/models/task-querier.model';
import {
    updateWithdrawalAmendmentAction,
} from '@app/withdrawal/withdrawal-amendments/store/withdrawal-amendment.action';

@UntilDestroy()
@Component({
    selector: 'lcms-withdrawal-amendment-page',
    template: ''
})
export class WithdrawalAmendmentPage implements OnInit, OnDestroy, AfterViewInit {
    @Input() withdrawalAmendmentTask!: WithdrawalAmendmentTaskSummary;
    mainForm: FormGroup;
    totalAmount = 0;
    withdrawalAmendment$!: Observable<WithdrawalAmendment>;
    withdrawalAmendment: WithdrawalAmendment | null;
    displayEditorDialog = false;
    displayEntryEditorDialog = false;
    displayAboutDialog = false;
    displayRemoveDialog = false;
    displayQueryDialog = false;
    actionMenuItems: MenuItem[] = [];
    printMenuItems: MenuItem[] = [];
    states: any[] = [];

    constructor(public confirmationService: ConfirmationService,
                public withdrawalService: WithdrawalService,
                public fb: FormBuilder,
                public store: Store<AppState>,
                public cdr: ChangeDetectorRef,
                public location: Location,
                public router: Router) {
        this.withdrawalAmendment = null;
    }

    ngOnInit() {
    }

    queryTask(val: TaskQuerier) {
        // this.store.dispatch(
        //     queryWithdrawalAmendmentTaskAction({
        //         taskId: this.WithdrawalAmendmentTask.taskId,
        //         body: {queryComment: val.queryComment, flowStateCandidate: val.flowStateCandidate}
        //     })
        // );
    }

    showEditorDialog() {
        this.displayEditorDialog = true;
    }

    hideEditorDialog() {
        this.displayEditorDialog = false;
    }


    onUpdate(journal: WithdrawalAmendment) {
        this.confirmationService.confirm({
            message: 'Are sure you want to perform this action?',
            header: 'Confirm',
            icon: 'pi pi-exclamation-triangle',
            accept: () => {
                this.store.dispatch(updateWithdrawalAmendmentAction(journal));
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
        this.router.navigate(['withdrawal/withdrawal-amendments/inbox/assigned']);
    }

    ngAfterViewInit() {
    }

    ngOnDestroy() {
    }
}

