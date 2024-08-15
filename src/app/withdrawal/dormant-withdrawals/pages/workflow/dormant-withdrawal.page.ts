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
import {
    completeDormantWithdrawalTaskAction,
    updateDormantWithdrawalAction
} from "@app/withdrawal/dormant-withdrawals/store/dormant-withdrawal.action";
import {WithdrawalTransaction} from "@app/shared/models/withdrawal-transaction.model";
import {WithdrawalDocument} from "@app/shared/models/withdrawal-document.model";
import {
    selectDormantWithdrawalDocumentChecklists,
    selectDormantWithdrawalDocuments,
    selectDormantWithdrawalTransactions
} from "@app/withdrawal/dormant-withdrawals/store/dormant-withdrawal.selector";
import {WithdrawalDocumentChecklist} from "@app/shared/models/withdrawal-document-checklist.model";
import {FlowState} from "@app/shared/models/flow-state.enum";
import {TaskRemover} from "@app/shared/models/task-remover.model";
import {
    releaseDormantWithdrawalTaskAction,
    removeDormantWithdrawalTaskAction
} from "@app/withdrawal/dormant-withdrawals/store/dormant-withdrawal.action";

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
    states: FlowState[] = [FlowState.DRAFTED, FlowState.PREPARED, FlowState.REQUESTED, FlowState.REGISTERED, FlowState.VERIFIED, FlowState.CHECKED];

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


    rejectTask() {
        this.confirmationService.confirm({
            message: 'Are sure you want to perform this action?',
            header: 'Confirm',
            icon: 'pi pi-exclamation-triangle',
            accept: () => {
            }
        });
    }

    removeTask(val: TaskRemover) {
        this.confirmationService.confirm({
            message: 'Are sure you want to perform this action?',
            header: 'Confirm',
            icon: 'pi pi-exclamation-triangle',
            accept: () => {
                this.store.dispatch(removeDormantWithdrawalTaskAction({
                    taskId: this.dormantWithdrawalTask.taskId,
                    body: val
                }));
            }
        });
    }

    releaseTask() {
        this.confirmationService.confirm({
            message: 'Are sure you want to perform this action?',
            header: 'Confirm',
            icon: 'pi pi-exclamation-triangle',
            accept: () => {
                this.store.dispatch(releaseDormantWithdrawalTaskAction({taskId: this.dormantWithdrawalTask.taskId}));
            }
        });
    }

    completeTask() {
        this.confirmationService.confirm({
            message: 'Are sure you want to perform this action?',
            header: 'Confirm',
            icon: 'pi pi-exclamation-triangle',
            accept: () => {
                this.store.dispatch(completeDormantWithdrawalTaskAction({taskId: this.dormantWithdrawalTask.taskId}));
            }
        });
    }

    ngAfterViewInit() {
    }

    ngOnDestroy() {
    }
}

