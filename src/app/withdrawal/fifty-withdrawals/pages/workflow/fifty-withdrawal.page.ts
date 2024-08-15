import {AfterViewInit, ChangeDetectorRef, Component, Input, OnDestroy, OnInit} from '@angular/core';
import {Observable} from 'rxjs';
import {ConfirmationService, MenuItem} from 'primeng/api';
import {Location} from '@angular/common';
import {AppState} from '@app/core/core.state';
import {select, Store} from '@ngrx/store';
import {FormBuilder, FormGroup} from '@angular/forms';
import {Router} from '@angular/router';
import {FiftyWithdrawal, FiftyWithdrawalTaskSummary} from '@app/shared/models/fifty-withdrawal.model';
import {WithdrawalService} from '@app/services/withdrawal.service';
import {UntilDestroy} from '@ngneat/until-destroy';
import {TaskQuerier} from '@app/shared/models/task-querier.model';
import {updateFiftyWithdrawalAction} from "@app/withdrawal/fifty-withdrawals/store/fifty-withdrawal.action";
import {WithdrawalTransaction} from "@app/shared/models/withdrawal-transaction.model";
import {WithdrawalDocument} from "@app/shared/models/withdrawal-document.model";
import {
    selectFiftyWithdrawalDocumentChecklists,
    selectFiftyWithdrawalDocuments,
    selectFiftyWithdrawalTransactions
} from "@app/withdrawal/fifty-withdrawals/store/fifty-withdrawal.selector";
import {WithdrawalDocumentChecklist} from "@app/shared/models/withdrawal-document-checklist.model";
import {FlowState} from "@app/shared/models/flow-state.enum";
import {TaskRemover} from "@app/shared/models/task-remover.model";
import {
    releaseHajjWithdrawalTaskAction,
    removeHajjWithdrawalTaskAction
} from "@app/withdrawal/hajj-withdrawals/store/hajj-withdrawal.action";
import {completeHajjWithdrawalTaskAction} from "@app/frontdesk/withdrawals/store/withdrawal.action";

@UntilDestroy()
@Component({
    selector: 'lcms-fifty-withdrawal-page',
    template: ''
})
export class FiftyWithdrawalPage implements OnInit, OnDestroy, AfterViewInit {
    @Input() fiftyWithdrawalTask!: FiftyWithdrawalTaskSummary;
    mainForm: FormGroup;
    totalAmount = 0;
    fiftyWithdrawal$!: Observable<FiftyWithdrawal>;
    fiftyWithdrawal: FiftyWithdrawal | null;
    fiftyWithdrawalDocuments$: Observable<WithdrawalDocument[]>;
    fiftyWithdrawalDocumentChecklists$: Observable<WithdrawalDocumentChecklist[]>;
    fiftyWithdrawalTransactions$: Observable<WithdrawalTransaction[]>;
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
        this.fiftyWithdrawal = null;
        this.fiftyWithdrawalDocuments$ = this.store.pipe(select(selectFiftyWithdrawalDocuments));
        this.fiftyWithdrawalDocumentChecklists$ = this.store.pipe(select(selectFiftyWithdrawalDocumentChecklists));
        this.fiftyWithdrawalTransactions$ = this.store.pipe(select(selectFiftyWithdrawalTransactions));
    }

    ngOnInit() {
    }

    queryTask(val: TaskQuerier) {
        // this.store.dispatch(
        //     queryFiftyWithdrawalTaskAction({
        //         taskId: this.FiftyWithdrawalTask.taskId,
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


    onUpdate(verification: FiftyWithdrawal) {
        this.confirmationService.confirm({
            message: 'Are sure you want to perform this action?',
            header: 'Confirm',
            icon: 'pi pi-exclamation-triangle',
            accept: () => {
                this.store.dispatch(updateFiftyWithdrawalAction(verification));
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
        this.router.navigate(['/withdrawal/fifty-withdrawals/inbox/assigned']);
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
                this.store.dispatch(removeHajjWithdrawalTaskAction({
                    taskId: this.fiftyWithdrawalTask.taskId,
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
                this.store.dispatch(releaseHajjWithdrawalTaskAction({taskId: this.fiftyWithdrawalTask.taskId}));
            }
        });
    }

    completeTask() {
        this.confirmationService.confirm({
            message: 'Are sure you want to perform this action?',
            header: 'Confirm',
            icon: 'pi pi-exclamation-triangle',
            accept: () => {
                this.store.dispatch(completeHajjWithdrawalTaskAction({taskId: this.fiftyWithdrawalTask.taskId}));
            }
        });
    }


    ngAfterViewInit() {
    }

    ngOnDestroy() {
    }
}

