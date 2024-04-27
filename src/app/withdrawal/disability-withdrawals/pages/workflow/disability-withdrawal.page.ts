import {AfterViewInit, ChangeDetectorRef, Component, Input, OnDestroy, OnInit} from '@angular/core';
import {Observable} from 'rxjs';
import {ConfirmationService, MenuItem} from 'primeng/api';
import {Location} from '@angular/common';
import {AppState} from '@app/core/core.state';
import {select, Store} from '@ngrx/store';
import {FormBuilder, FormGroup} from '@angular/forms';
import {Router} from '@angular/router';
import {DisabilityWithdrawal, DisabilityWithdrawalTaskSummary} from '@app/shared/models/disability-withdrawal.model';
import {WithdrawalService} from '@app/services/withdrawal.service';
import {UntilDestroy} from '@ngneat/until-destroy';
import {TaskQuerier} from '@app/shared/models/task-querier.model';
import {
    updateDisabilityWithdrawalAction
} from "@app/withdrawal/disability-withdrawals/store/disability-withdrawal.action";
import {WithdrawalBudget} from "@app/shared/models/withdrawal-budget.model";
import {WithdrawalTransaction} from "@app/shared/models/withdrawal-transaction.model";
import {WithdrawalDocument} from "@app/shared/models/withdrawal-document.model";
import {
    selectDisabilityWithdrawalDocumentChecklists,
    selectDisabilityWithdrawalDocuments,
    selectDisabilityWithdrawalTransactions
} from "@app/withdrawal/disability-withdrawals/store/disability-withdrawal.selector";
import {WithdrawalDocumentChecklist} from "@app/shared/models/withdrawal-document-checklist.model";

@UntilDestroy()
@Component({
    selector: 'lcms-disability-withdrawal-page',
    template: ''
})
export class DisabilityWithdrawalPage implements OnInit, OnDestroy, AfterViewInit {
    @Input() disabilityWithdrawalTask!: DisabilityWithdrawalTaskSummary;
    mainForm: FormGroup;
    totalAmount = 0;
    disabilityWithdrawal$!: Observable<DisabilityWithdrawal>;
    disabilityWithdrawal: DisabilityWithdrawal | null;
    disabilityWithdrawalBudget$: Observable<WithdrawalBudget>;
    disabilityWithdrawalDocuments$: Observable<WithdrawalDocument[]>;
    disabilityWithdrawalDocumentChecklists$: Observable<WithdrawalDocumentChecklist[]>;
    disabilityWithdrawalTransactions$: Observable<WithdrawalTransaction[]>;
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
        this.disabilityWithdrawal = null;
        this.disabilityWithdrawalDocuments$ = this.store.pipe(select(selectDisabilityWithdrawalDocuments));
        this.disabilityWithdrawalDocumentChecklists$ = this.store.pipe(select(selectDisabilityWithdrawalDocumentChecklists));
        this.disabilityWithdrawalTransactions$ = this.store.pipe(select(selectDisabilityWithdrawalTransactions));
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
        //     queryDisabilityWithdrawalTaskAction({
        //         taskId: this.DisabilityWithdrawalTask.taskId,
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


    onUpdate(verification: DisabilityWithdrawal) {
        this.confirmationService.confirm({
            message: 'Are sure you want to perform this action?',
            header: 'Confirm',
            icon: 'pi pi-exclamation-triangle',
            accept: () => {
                this.store.dispatch(updateDisabilityWithdrawalAction(verification));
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
        this.router.navigate(['/withdrawal/disability-withdrawals/inbox/assigned']);
    }

    ngAfterViewInit() {
    }

    ngOnDestroy() {
    }
}

