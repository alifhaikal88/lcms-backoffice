import {AfterViewInit, ChangeDetectorRef, Component, Input, OnDestroy, OnInit} from '@angular/core';
import {Observable} from 'rxjs';
import {ConfirmationService, MenuItem} from 'primeng/api';
import {Location} from '@angular/common';
import {AppState} from '@app/core/core.state';
import {select, Store} from '@ngrx/store';
import {FormBuilder, FormGroup} from '@angular/forms';
import {Router} from '@angular/router';
import {VoluntaryWithdrawal, VoluntaryWithdrawalTaskSummary} from '@app/shared/models/voluntary-withdrawal.model';
import {WithdrawalService} from '@app/services/withdrawal.service';
import {UntilDestroy} from '@ngneat/until-destroy';
import {TaskQuerier} from '@app/shared/models/task-querier.model';
import {updateVoluntaryWithdrawalAction} from "@app/withdrawal/voluntary-withdrawals/store/voluntary-withdrawal.action";
import {WithdrawalBudget} from "@app/shared/models/withdrawal-budget.model";
import {WithdrawalTransaction} from "@app/shared/models/withdrawal-transaction.model";
import {WithdrawalDocument} from "@app/shared/models/withdrawal-document.model";
import {
    selectVoluntaryWithdrawalDocumentChecklists,
    selectVoluntaryWithdrawalDocuments,
    selectVoluntaryWithdrawalTransactions
} from "@app/withdrawal/voluntary-withdrawals/store/voluntary-withdrawal.selector";
import {WithdrawalDocumentChecklist} from "@app/shared/models/withdrawal-document-checklist.model";

@UntilDestroy()
@Component({
    selector: 'lcms-voluntary-withdrawal-page',
    template: ''
})
export class VoluntaryWithdrawalPage implements OnInit, OnDestroy, AfterViewInit {
    @Input() voluntaryWithdrawalTask!: VoluntaryWithdrawalTaskSummary;
    mainForm: FormGroup;
    totalAmount = 0;
    voluntaryWithdrawal$!: Observable<VoluntaryWithdrawal>;
    voluntaryWithdrawal: VoluntaryWithdrawal | null;
    voluntaryWithdrawalBudget$: Observable<WithdrawalBudget>;
    voluntaryWithdrawalDocuments$: Observable<WithdrawalDocument[]>;
    voluntaryWithdrawalDocumentChecklists$: Observable<WithdrawalDocumentChecklist[]>;
    voluntaryWithdrawalTransactions$: Observable<WithdrawalTransaction[]>;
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
        this.voluntaryWithdrawal = null;
        this.voluntaryWithdrawalDocuments$ = this.store.pipe(select(selectVoluntaryWithdrawalDocuments));
        this.voluntaryWithdrawalDocumentChecklists$ = this.store.pipe(select(selectVoluntaryWithdrawalDocumentChecklists));
        this.voluntaryWithdrawalTransactions$ = this.store.pipe(select(selectVoluntaryWithdrawalTransactions));
        this.states = [
            {status: 'DRAFT', current: true},
            {status: 'VERIFY', current: false},
            {status: 'CHECK', current: false},
            {status: 'APPROVE', current: false}
        ];
    }

    ngOnInit() {
    }

    queryTask(val: TaskQuerier) {
        // this.store.dispatch(
        //     queryVoluntaryWithdrawalTaskAction({
        //         taskId: this.VoluntaryWithdrawalTask.taskId,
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


    onUpdate(verification: VoluntaryWithdrawal) {
        this.confirmationService.confirm({
            message: 'Are sure you want to perform this action?',
            header: 'Confirm',
            icon: 'pi pi-exclamation-triangle',
            accept: () => {
                this.store.dispatch(updateVoluntaryWithdrawalAction(verification));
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
        this.router.navigate(['/withdrawal/voluntary-withdrawals/inbox/assigned']);
    }

    ngAfterViewInit() {
    }

    ngOnDestroy() {
    }
}

