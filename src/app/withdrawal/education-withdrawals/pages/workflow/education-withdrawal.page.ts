import {AfterViewInit, ChangeDetectorRef, Component, Input, OnDestroy, OnInit} from '@angular/core';
import {Observable} from 'rxjs';
import {ConfirmationService, MenuItem} from 'primeng/api';
import {Location} from '@angular/common';
import {AppState} from '@app/core/core.state';
import {select, Store} from '@ngrx/store';
import {FormBuilder, FormGroup} from '@angular/forms';
import {Router} from '@angular/router';
import {EducationWithdrawal, EducationWithdrawalTaskSummary} from '@app/shared/models/education-withdrawal.model';
import {WithdrawalService} from '@app/services/withdrawal.service';
import {UntilDestroy} from '@ngneat/until-destroy';
import {TaskQuerier} from '@app/shared/models/task-querier.model';
import {updateEducationWithdrawalAction} from "@app/withdrawal/education-withdrawals/store/education-withdrawal.action";
import {WithdrawalBudget} from "@app/shared/models/withdrawal-budget.model";
import {WithdrawalTransaction} from "@app/shared/models/withdrawal-transaction.model";
import {WithdrawalDocument} from "@app/shared/models/withdrawal-document.model";
import {
    selectEducationWithdrawalDocumentChecklists,
    selectEducationWithdrawalDocuments,
    selectEducationWithdrawalTransactions
} from "@app/withdrawal/education-withdrawals/store/education-withdrawal.selector";
import {WithdrawalDocumentChecklist} from "@app/shared/models/withdrawal-document-checklist.model";

@UntilDestroy()
@Component({
    selector: 'lcms-education-withdrawal-page',
    template: ''
})
export class EducationWithdrawalPage implements OnInit, OnDestroy, AfterViewInit {
    @Input() educationWithdrawalTask!: EducationWithdrawalTaskSummary;
    mainForm: FormGroup;
    totalAmount = 0;
    educationWithdrawal$!: Observable<EducationWithdrawal>;
    educationWithdrawal: EducationWithdrawal | null;
    educationWithdrawalBudget$: Observable<WithdrawalBudget>;
    educationWithdrawalDocuments$: Observable<WithdrawalDocument[]>;
    educationWithdrawalDocumentChecklists$: Observable<WithdrawalDocumentChecklist[]>;
    educationWithdrawalTransactions$: Observable<WithdrawalTransaction[]>;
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
        this.educationWithdrawal = null;
        this.educationWithdrawalDocuments$ = this.store.pipe(select(selectEducationWithdrawalDocuments));
        this.educationWithdrawalDocumentChecklists$ = this.store.pipe(select(selectEducationWithdrawalDocumentChecklists));
        this.educationWithdrawalTransactions$ = this.store.pipe(select(selectEducationWithdrawalTransactions));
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
        //     queryEducationWithdrawalTaskAction({
        //         taskId: this.EducationWithdrawalTask.taskId,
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


    onUpdate(verification: EducationWithdrawal) {
        this.confirmationService.confirm({
            message: 'Are sure you want to perform this action?',
            header: 'Confirm',
            icon: 'pi pi-exclamation-triangle',
            accept: () => {
                this.store.dispatch(updateEducationWithdrawalAction(verification));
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
        this.router.navigate(['/withdrawal/education-withdrawals/inbox/assigned']);
    }

    ngAfterViewInit() {
    }

    ngOnDestroy() {
    }
}

