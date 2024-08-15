import {AfterViewInit, ChangeDetectorRef, Component, Input, OnDestroy, OnInit} from '@angular/core';
import {Observable} from 'rxjs';
import {ConfirmationService, MenuItem} from 'primeng/api';
import {Location} from '@angular/common';
import {AppState} from '@app/core/core.state';
import {select, Store} from '@ngrx/store';
import {FormBuilder, FormGroup} from '@angular/forms';
import {Router} from '@angular/router';
import {ProgramWithdrawal, ProgramWithdrawalTaskSummary} from '@app/shared/models/program-withdrawal.model';
import {WithdrawalService} from '@app/services/withdrawal.service';
import {UntilDestroy} from '@ngneat/until-destroy';
import {TaskQuerier} from '@app/shared/models/task-querier.model';
import {updateProgramWithdrawalAction} from "@app/withdrawal/program-withdrawals/store/program-withdrawal.action";
import {WithdrawalTransaction} from "@app/shared/models/withdrawal-transaction.model";
import {WithdrawalDocument} from "@app/shared/models/withdrawal-document.model";
import {
    selectProgramWithdrawalDocumentChecklists,
    selectProgramWithdrawalDocuments,
    selectProgramWithdrawalTransactions
} from "@app/withdrawal/program-withdrawals/store/program-withdrawal.selector";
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
    selector: 'lcms-program-withdrawal-page',
    template: ''
})
export class ProgramWithdrawalPage implements OnInit, OnDestroy, AfterViewInit {
    @Input() programWithdrawalTask!: ProgramWithdrawalTaskSummary;
    mainForm: FormGroup;
    totalAmount = 0;
    programWithdrawal$!: Observable<ProgramWithdrawal>;
    programWithdrawal: ProgramWithdrawal | null;
    programWithdrawalDocuments$: Observable<WithdrawalDocument[]>;
    programWithdrawalDocumentChecklists$: Observable<WithdrawalDocumentChecklist[]>;
    programWithdrawalTransactions$: Observable<WithdrawalTransaction[]>;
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
        this.programWithdrawal = null;
        this.programWithdrawalDocuments$ = this.store.pipe(select(selectProgramWithdrawalDocuments));
        this.programWithdrawalDocumentChecklists$ = this.store.pipe(select(selectProgramWithdrawalDocumentChecklists));
        this.programWithdrawalTransactions$ = this.store.pipe(select(selectProgramWithdrawalTransactions));
    }

    ngOnInit() {
    }

    queryTask(val: TaskQuerier) {
        // this.store.dispatch(
        //     queryProgramWithdrawalTaskAction({
        //         taskId: this.ProgramWithdrawalTask.taskId,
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


    onUpdate(verification: ProgramWithdrawal) {
        this.confirmationService.confirm({
            message: 'Are sure you want to perform this action?',
            header: 'Confirm',
            icon: 'pi pi-exclamation-triangle',
            accept: () => {
                this.store.dispatch(updateProgramWithdrawalAction(verification));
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
        this.router.navigate(['/withdrawal/program-withdrawals/inbox/assigned']);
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
                    taskId: this.programWithdrawalTask.taskId,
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
                this.store.dispatch(releaseHajjWithdrawalTaskAction({taskId: this.programWithdrawalTask.taskId}));
            }
        });
    }

    completeTask() {
        this.confirmationService.confirm({
            message: 'Are sure you want to perform this action?',
            header: 'Confirm',
            icon: 'pi pi-exclamation-triangle',
            accept: () => {
                this.store.dispatch(completeHajjWithdrawalTaskAction({taskId: this.programWithdrawalTask.taskId}));
            }
        });
    }

    ngAfterViewInit() {
    }

    ngOnDestroy() {
    }
}

