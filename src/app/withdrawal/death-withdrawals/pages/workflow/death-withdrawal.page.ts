import {AfterViewInit, ChangeDetectorRef, Component, Input, OnDestroy, OnInit} from '@angular/core';
import {Observable} from 'rxjs';
import {ConfirmationService, MenuItem} from 'primeng/api';
import {Location} from '@angular/common';
import {AppState} from '@app/core/core.state';
import {select, Store} from '@ngrx/store';
import {FormBuilder, FormGroup} from '@angular/forms';
import {Router} from '@angular/router';
import {DeathWithdrawal, DeathWithdrawalTaskSummary} from '@app/shared/models/death-withdrawal.model';
import {WithdrawalService} from '@app/services/withdrawal.service';
import {UntilDestroy} from '@ngneat/until-destroy';
import {TaskQuerier} from '@app/shared/models/task-querier.model';
import {
    addDeathWithdrawalBeneficiaryAction, completeDeathWithdrawalTaskAction,
    deleteDeathWithdrawalBeneficiaryAction,
    updateDeathWithdrawalAction,
    updateDeathWithdrawalBeneficiaryAction
} from "@app/withdrawal/death-withdrawals/store/death-withdrawal.action";
import {WithdrawalTransaction} from "@app/shared/models/withdrawal-transaction.model";
import {WithdrawalDocument} from "@app/shared/models/withdrawal-document.model";
import {
    selectDeathWithdrawalBeneficiaries,
    selectDeathWithdrawalDocumentChecklists,
    selectDeathWithdrawalDocuments,
    selectDeathWithdrawalTransactions
} from "@app/withdrawal/death-withdrawals/store/death-withdrawal.selector";
import {WithdrawalDocumentChecklist} from "@app/shared/models/withdrawal-document-checklist.model";
import {DeathWithdrawalBeneficiary} from "@app/shared/models/death-withdrawal-beneficiary.model";
import {FlowState} from "@app/shared/models/flow-state.enum";
import {TaskRemover} from "@app/shared/models/task-remover.model";
import {
    releaseDeathWithdrawalTaskAction,
    removeDeathWithdrawalTaskAction
} from "@app/withdrawal/death-withdrawals/store/death-withdrawal.action";

@UntilDestroy()
@Component({
    selector: 'lcms-death-withdrawal-page',
    template: ''
})
export class DeathWithdrawalPage implements OnInit, OnDestroy, AfterViewInit {
    @Input() deathWithdrawalTask!: DeathWithdrawalTaskSummary;
    mainForm: FormGroup;
    totalAmount = 0;
    deathWithdrawal$!: Observable<DeathWithdrawal>;
    deathWithdrawal: DeathWithdrawal | null;
    deathWithdrawalDocuments$: Observable<WithdrawalDocument[]>;
    deathWithdrawalDocumentChecklists$: Observable<WithdrawalDocumentChecklist[]>;
    deathWithdrawalTransactions$: Observable<WithdrawalTransaction[]>;
    deathWithdrawalBeneficiaries$: Observable<DeathWithdrawalBeneficiary[]>;
    displayEditorDialog = false;
    displayEntryEditorDialog = false;
    displayBeneficiaryEditorDialog = false;
    displayAboutDialog = false;
    displayRemoveDialog = false;
    displayQueryDialog = false;
    selectedBeneficiary: DeathWithdrawalBeneficiary | null;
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
        this.deathWithdrawal = null;
        this.deathWithdrawalBeneficiaries$ = this.store.pipe(select(selectDeathWithdrawalBeneficiaries));
        this.deathWithdrawalDocuments$ = this.store.pipe(select(selectDeathWithdrawalDocuments));
        this.deathWithdrawalDocumentChecklists$ = this.store.pipe(select(selectDeathWithdrawalDocumentChecklists));
        this.deathWithdrawalTransactions$ = this.store.pipe(select(selectDeathWithdrawalTransactions));
    }

    ngOnInit() {
    }

    queryTask(val: TaskQuerier) {
        // this.store.dispatch(
        //     queryDeathWithdrawalTaskAction({
        //         taskId: this.DeathWithdrawalTask.taskId,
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


    onUpdate(verification: DeathWithdrawal) {
        this.confirmationService.confirm({
            message: 'Are sure you want to perform this action?',
            header: 'Confirm',
            icon: 'pi pi-exclamation-triangle',
            accept: () => {
                this.store.dispatch(updateDeathWithdrawalAction(verification));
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


    addBeneficiary() {
        this.selectedBeneficiary = null;
        this.showBeneficiaryEditor();
    }

    editBeneficiary(beneficiary: DeathWithdrawalBeneficiary) {
        this.selectedBeneficiary = beneficiary;
        this.showBeneficiaryEditor();
    }

    showBeneficiaryEditor(): void {
        this.displayBeneficiaryEditorDialog = true;
    }

    hideBeneficiaryEditor(): void {
        this.displayBeneficiaryEditorDialog = false;
    }

    onAddBeneficiary(beneficiary: DeathWithdrawalBeneficiary): void {
        this.store.dispatch(addDeathWithdrawalBeneficiaryAction({
            withdrawal: this.deathWithdrawal,
            beneficiary: beneficiary
        }));
    }

    onUpdateBeneficiary(beneficiary: DeathWithdrawalBeneficiary): void {
        this.store.dispatch(updateDeathWithdrawalBeneficiaryAction({
            withdrawal: this.deathWithdrawal,
            beneficiary: beneficiary
        }));
    }

    onDeleteBeneficiary(beneficiary: DeathWithdrawalBeneficiary): void {
        this.confirmationService.confirm({
            message: 'Are you sure that you want to perform this action?',
            header: 'Delete beneficiary',
            accept: () => {
                this.store.dispatch(deleteDeathWithdrawalBeneficiaryAction({
                    withdrawal: this.deathWithdrawal,
                    beneficiary
                }));
                this.hideBeneficiaryEditor();
            }
        });
    }


    goBack() {
        this.location.back();
    }

    back() {
        this.router.navigate(['/withdrawal/death-withdrawals/inbox/assigned']);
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
                this.store.dispatch(removeDeathWithdrawalTaskAction({
                    taskId: this.deathWithdrawalTask.taskId,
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
                this.store.dispatch(releaseDeathWithdrawalTaskAction({taskId: this.deathWithdrawalTask.taskId}));
            }
        });
    }

    completeTask() {
        this.confirmationService.confirm({
            message: 'Are sure you want to perform this action?',
            header: 'Confirm',
            icon: 'pi pi-exclamation-triangle',
            accept: () => {
                this.store.dispatch(completeDeathWithdrawalTaskAction({taskId: this.deathWithdrawalTask.taskId}));
            }
        });
    }

    ngAfterViewInit() {
    }

    ngOnDestroy() {
    }
}

