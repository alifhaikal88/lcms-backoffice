import {AfterViewInit, ChangeDetectorRef, Component, Input, OnDestroy, OnInit} from '@angular/core';
import {Observable} from 'rxjs';
import {ConfirmationService, MenuItem} from 'primeng/api';
import {Location} from '@angular/common';
import {AppState} from '@app/core/core.state';
import {select, Store} from '@ngrx/store';
import {FormBuilder, FormGroup} from '@angular/forms';
import {Router} from '@angular/router';
import {EosWithdrawal, EosWithdrawalTaskSummary} from '@app/shared/models/eos-withdrawal.model';
import {WithdrawalService} from '@app/services/withdrawal.service';
import {UntilDestroy} from '@ngneat/until-destroy';
import {TaskQuerier} from '@app/shared/models/task-querier.model';
import {updateEosWithdrawalAction} from "@app/withdrawal/eos-withdrawals/store/eos-withdrawal.action";
import {WithdrawalBudget} from "@app/shared/models/withdrawal-budget.model";
import {WithdrawalTransaction} from "@app/shared/models/withdrawal-transaction.model";
import {WithdrawalDocument} from "@app/shared/models/withdrawal-document.model";
import {
    selectEosWithdrawalDocumentChecklists,
    selectEosWithdrawalDocuments,
    selectEosWithdrawalTransactions
} from "@app/withdrawal/eos-withdrawals/store/eos-withdrawal.selector";
import {WithdrawalDocumentChecklist} from "@app/shared/models/withdrawal-document-checklist.model";

@UntilDestroy()
@Component({
    selector: 'lcms-eos-withdrawal-page',
    template: ''
})
export class EosWithdrawalPage implements OnInit, OnDestroy, AfterViewInit {
    @Input() eosWithdrawalTask!: EosWithdrawalTaskSummary;
    mainForm: FormGroup;
    totalAmount = 0;
    eosWithdrawal$!: Observable<EosWithdrawal>;
    eosWithdrawal: EosWithdrawal | null;
    eosWithdrawalBudget$: Observable<WithdrawalBudget>;
    eosWithdrawalDocuments$: Observable<WithdrawalDocument[]>;
    eosWithdrawalDocumentChecklists$: Observable<WithdrawalDocumentChecklist[]>;
    eosWithdrawalTransactions$: Observable<WithdrawalTransaction[]>;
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
        this.eosWithdrawal = null;
        this.eosWithdrawalDocuments$ = this.store.pipe(select(selectEosWithdrawalDocuments));
        this.eosWithdrawalDocumentChecklists$ = this.store.pipe(select(selectEosWithdrawalDocumentChecklists));
        this.eosWithdrawalTransactions$ = this.store.pipe(select(selectEosWithdrawalTransactions));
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
        //     queryEosWithdrawalTaskAction({
        //         taskId: this.EosWithdrawalTask.taskId,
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


    onUpdate(verification: EosWithdrawal) {
        this.confirmationService.confirm({
            message: 'Are sure you want to perform this action?',
            header: 'Confirm',
            icon: 'pi pi-exclamation-triangle',
            accept: () => {
                this.store.dispatch(updateEosWithdrawalAction(verification));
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
        this.router.navigate(['/withdrawal/eos-withdrawals/inbox/assigned']);
    }

    ngAfterViewInit() {
    }

    ngOnDestroy() {
    }
}

