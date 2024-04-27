import {AfterViewInit, ChangeDetectorRef, Component, Input, OnDestroy, OnInit} from '@angular/core';
import {Observable} from 'rxjs';
import {ConfirmationService, MenuItem} from 'primeng/api';
import {Location} from '@angular/common';
import {AppState} from '@app/core/core.state';
import {select, Store} from '@ngrx/store';
import {FormBuilder, FormGroup} from '@angular/forms';
import {Router} from '@angular/router';
import {HousingWithdrawal, HousingWithdrawalTaskSummary} from '@app/shared/models/housing-withdrawal.model';
import {WithdrawalService} from '@app/services/withdrawal.service';
import {UntilDestroy} from '@ngneat/until-destroy';
import {TaskQuerier} from '@app/shared/models/task-querier.model';
import {updateHousingWithdrawalAction} from "@app/withdrawal/housing-withdrawals/store/housing-withdrawal.action";
import {WithdrawalBudget} from "@app/shared/models/withdrawal-budget.model";
import {WithdrawalTransaction} from "@app/shared/models/withdrawal-transaction.model";
import {WithdrawalDocument} from "@app/shared/models/withdrawal-document.model";
import {
    selectHousingWithdrawalDocumentChecklists,
    selectHousingWithdrawalDocuments,
    selectHousingWithdrawalTransactions
} from "@app/withdrawal/housing-withdrawals/store/housing-withdrawal.selector";
import {WithdrawalDocumentChecklist} from "@app/shared/models/withdrawal-document-checklist.model";

@UntilDestroy()
@Component({
    selector: 'lcms-housing-withdrawal-page',
    template: ''
})
export class HousingWithdrawalPage implements OnInit, OnDestroy, AfterViewInit {
    @Input() housingWithdrawalTask!: HousingWithdrawalTaskSummary;
    mainForm: FormGroup;
    totalAmount = 0;
    housingWithdrawal$!: Observable<HousingWithdrawal>;
    housingWithdrawal: HousingWithdrawal | null;
    housingWithdrawalBudget$: Observable<WithdrawalBudget>;
    housingWithdrawalDocuments$: Observable<WithdrawalDocument[]>;
    housingWithdrawalDocumentChecklists$: Observable<WithdrawalDocumentChecklist[]>;
    housingWithdrawalTransactions$: Observable<WithdrawalTransaction[]>;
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
        this.housingWithdrawal = null;
        this.housingWithdrawalDocuments$ = this.store.pipe(select(selectHousingWithdrawalDocuments));
        this.housingWithdrawalDocumentChecklists$ = this.store.pipe(select(selectHousingWithdrawalDocumentChecklists));
        this.housingWithdrawalTransactions$ = this.store.pipe(select(selectHousingWithdrawalTransactions));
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
        //     queryHousingWithdrawalTaskAction({
        //         taskId: this.HousingWithdrawalTask.taskId,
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


    onUpdate(verification: HousingWithdrawal) {
        this.confirmationService.confirm({
            message: 'Are sure you want to perform this action?',
            header: 'Confirm',
            icon: 'pi pi-exclamation-triangle',
            accept: () => {
                this.store.dispatch(updateHousingWithdrawalAction(verification));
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
        this.router.navigate(['/withdrawal/housing-withdrawals/inbox/assigned']);
    }

    ngAfterViewInit() {
    }

    ngOnDestroy() {
    }
}

