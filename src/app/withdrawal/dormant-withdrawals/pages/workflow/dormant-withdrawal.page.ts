import {AfterViewInit, ChangeDetectorRef, Component, Input, OnDestroy, OnInit} from '@angular/core';
import {Observable} from 'rxjs';
import {ConfirmationService, MenuItem} from 'primeng/api';
import {Location} from '@angular/common';
import {AppState} from '@app/core/core.state';
import {select, Store} from '@ngrx/store';
import {FormBuilder, FormGroup} from '@angular/forms';
import {Router} from '@angular/router';
import {DormantWithdrawal, DormantWithdrawalTaskSummary} from '@app/shared/models/dormant-withdrawal.model';
import {WithdrawalService} from '@app/services/withdrawal.service';
import {UntilDestroy} from '@ngneat/until-destroy';
import {TaskQuerier} from '@app/shared/models/task-querier.model';
import {updateDormantWithdrawalAction} from "@app/withdrawal/dormant-withdrawals/store/dormant-withdrawal.action";
import {WithdrawalBudget} from "@app/shared/models/withdrawal-budget.model";
import {WithdrawalTransaction} from "@app/shared/models/withdrawal-transaction.model";
import {WithdrawalDocument} from "@app/shared/models/withdrawal-document.model";
import {
    selectDormantWithdrawalDocumentChecklists,
    selectDormantWithdrawalDocuments,
    selectDormantWithdrawalTransactions
} from "@app/withdrawal/dormant-withdrawals/store/dormant-withdrawal.selector";
import {WithdrawalDocumentChecklist} from "@app/shared/models/withdrawal-document-checklist.model";

@UntilDestroy()
@Component({
    selector: 'lcms-dormant-withdrawal-page',
    template: ''
})
export class DormantWithdrawalPage implements OnInit, OnDestroy, AfterViewInit {
    @Input() dormantWithdrawalTask!: DormantWithdrawalTaskSummary;
    mainForm: FormGroup;
    totalAmount = 0;
    dormantWithdrawal$!: Observable<DormantWithdrawal>;
    dormantWithdrawal: DormantWithdrawal | null;
    dormantWithdrawalBudget$: Observable<WithdrawalBudget>;
    dormantWithdrawalDocuments$: Observable<WithdrawalDocument[]>;
    dormantWithdrawalDocumentChecklists$: Observable<WithdrawalDocumentChecklist[]>;
    dormantWithdrawalTransactions$: Observable<WithdrawalTransaction[]>;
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
        this.dormantWithdrawal = null;
        this.dormantWithdrawalDocuments$ = this.store.pipe(select(selectDormantWithdrawalDocuments));
        this.dormantWithdrawalDocumentChecklists$ = this.store.pipe(select(selectDormantWithdrawalDocumentChecklists));
        this.dormantWithdrawalTransactions$ = this.store.pipe(select(selectDormantWithdrawalTransactions));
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
        //     queryDormantWithdrawalTaskAction({
        //         taskId: this.DormantWithdrawalTask.taskId,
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


    onUpdate(verification: DormantWithdrawal) {
        this.confirmationService.confirm({
            message: 'Are sure you want to perform this action?',
            header: 'Confirm',
            icon: 'pi pi-exclamation-triangle',
            accept: () => {
                this.store.dispatch(updateDormantWithdrawalAction(verification));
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
        this.router.navigate(['/withdrawal/dormant-withdrawals/inbox/assigned']);
    }

    ngAfterViewInit() {
    }

    ngOnDestroy() {
    }
}

