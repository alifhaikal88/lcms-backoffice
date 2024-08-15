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
import {
    completeEosWithdrawalTaskAction,
    completeEosWithdrawalTaskSuccessAction,
    updateEosWithdrawalAction
} from "@app/withdrawal/eos-withdrawals/store/eos-withdrawal.action";
import {WithdrawalTransaction} from "@app/shared/models/withdrawal-transaction.model";
import {WithdrawalDocument} from "@app/shared/models/withdrawal-document.model";
import {
    selectEosWithdrawalDocumentChecklists,
    selectEosWithdrawalDocuments,
    selectEosWithdrawalTransactions
} from "@app/withdrawal/eos-withdrawals/store/eos-withdrawal.selector";
import {WithdrawalDocumentChecklist} from "@app/shared/models/withdrawal-document-checklist.model";
import {FlowState} from "@app/shared/models/flow-state.enum";
import {TaskRemover} from "@app/shared/models/task-remover.model";
import {
    releaseEosWithdrawalTaskAction,
    removeEosWithdrawalTaskAction
} from "@app/withdrawal/eos-withdrawals/store/eos-withdrawal.action";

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
    states: FlowState[] = [FlowState.DRAFTED, FlowState.PREPARED, FlowState.REQUESTED, FlowState.REGISTERED, FlowState.VERIFIED, FlowState.CHECKED];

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
                this.store.dispatch(removeEosWithdrawalTaskAction({
                    taskId: this.eosWithdrawalTask.taskId,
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
                this.store.dispatch(releaseEosWithdrawalTaskAction({taskId: this.eosWithdrawalTask.taskId}));
            }
        });
    }

    completeTask() {
        this.confirmationService.confirm({
            message: 'Are sure you want to perform this action?',
            header: 'Confirm',
            icon: 'pi pi-exclamation-triangle',
            accept: () => {
                this.store.dispatch(completeEosWithdrawalTaskAction({taskId: this.eosWithdrawalTask.taskId}));
            }
        });
    }


    ngAfterViewInit() {
    }

    ngOnDestroy() {
    }
}

