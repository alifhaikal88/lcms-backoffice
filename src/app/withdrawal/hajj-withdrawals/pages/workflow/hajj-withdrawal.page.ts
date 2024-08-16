import {AfterViewInit, ChangeDetectorRef, Component, Input, OnDestroy, OnInit} from '@angular/core';
import {Observable} from 'rxjs';
import {ConfirmationService, MenuItem} from 'primeng/api';
import {Location} from '@angular/common';
import {AppState} from '@app/core/core.state';
import {select, Store} from '@ngrx/store';
import {FormBuilder, FormGroup} from '@angular/forms';
import {Router} from '@angular/router';
import {HajjWithdrawal, HajjWithdrawalTaskSummary} from '@app/shared/models/hajj-withdrawal.model';
import {WithdrawalService} from '@app/services/withdrawal.service';
import {UntilDestroy} from '@ngneat/until-destroy';
import {TaskQuerier} from '@app/shared/models/task-querier.model';
import {
    completeHajjWithdrawalTaskAction,
    releaseHajjWithdrawalTaskAction,
    removeHajjWithdrawalTaskAction,
    updateHajjWithdrawalAction
} from "@app/withdrawal/hajj-withdrawals/store/hajj-withdrawal.action";
import {WithdrawalTransaction} from "@app/shared/models/withdrawal-transaction.model";
import {WithdrawalDocument} from "@app/shared/models/withdrawal-document.model";
import {
    selectHajjWithdrawalDocumentChecklists,
    selectHajjWithdrawalDocuments,
    selectHajjWithdrawalTransactions
} from "@app/withdrawal/hajj-withdrawals/store/hajj-withdrawal.selector";
import {WithdrawalDocumentChecklist} from "@app/shared/models/withdrawal-document-checklist.model";
import {FlowState} from "@app/shared/models/flow-state.enum";
import {TaskRemover} from "@app/shared/models/task-remover.model";

@UntilDestroy()
@Component({
    selector: 'lcms-hajj-withdrawal-page',
    template: ''
})
export class HajjWithdrawalPage implements OnInit, OnDestroy, AfterViewInit {
    @Input() hajjWithdrawalTask!: HajjWithdrawalTaskSummary;
    mainForm: FormGroup;
    totalAmount = 0;
    hajjWithdrawal$!: Observable<HajjWithdrawal>;
    hajjWithdrawal: HajjWithdrawal | null;
    hajjWithdrawalDocuments$: Observable<WithdrawalDocument[]>;
    hajjWithdrawalDocumentChecklists$: Observable<WithdrawalDocumentChecklist[]>;
    hajjWithdrawalTransactions$: Observable<WithdrawalTransaction[]>;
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
        this.hajjWithdrawal = null;
        this.hajjWithdrawalDocuments$ = this.store.pipe(select(selectHajjWithdrawalDocuments));
        this.hajjWithdrawalDocumentChecklists$ = this.store.pipe(select(selectHajjWithdrawalDocumentChecklists));
        this.hajjWithdrawalTransactions$ = this.store.pipe(select(selectHajjWithdrawalTransactions));
    }

    ngOnInit() {
    }

    removeTask(val: TaskRemover) {
        this.confirmationService.confirm({
            message: 'Are sure you want to perform this action?',
            header: 'Confirm',
            icon: 'pi pi-exclamation-triangle',
            accept: () => {
                this.store.dispatch(removeHajjWithdrawalTaskAction({
                    taskId: this.hajjWithdrawalTask.taskId,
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
                this.store.dispatch(releaseHajjWithdrawalTaskAction({taskId: this.hajjWithdrawalTask.taskId}));
            }
        });
    }

    completeTask() {
        this.confirmationService.confirm({
            message: 'Are sure you want to perform this action?',
            header: 'Confirm',
            icon: 'pi pi-exclamation-triangle',
            accept: () => {
                this.store.dispatch(completeHajjWithdrawalTaskAction({
                    taskId: this.hajjWithdrawalTask.taskId
                }));
            }
        });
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

    queryTask(val: TaskQuerier) {
        // this.store.dispatch(
        //     queryHajjWithdrawalTaskAction({
        //         taskId: this.HajjWithdrawalTask.taskId,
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


    onUpdate(withdrawal: HajjWithdrawal) {
        this.confirmationService.confirm({
            message: 'Are sure you want to perform this action?',
            header: 'Confirm',
            icon: 'pi pi-exclamation-triangle',
            accept: () => {
                this.store.dispatch(updateHajjWithdrawalAction(withdrawal));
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
        this.router.navigate(['/withdrawal/hajj-withdrawals/inbox/assigned']);
    }

    ngAfterViewInit() {
    }

    ngOnDestroy() {
    }
}

