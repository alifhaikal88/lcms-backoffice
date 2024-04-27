import {AfterViewInit, Component, OnInit} from '@angular/core';
import {TaskRemover} from '@app/shared/models/task-remover.model';
import {ContextMenu} from 'primeng/contextmenu';
import {select} from '@ngrx/store';
import {UntilDestroy, untilDestroyed} from '@ngneat/until-destroy';
import {DeathWithdrawalPage} from "@app/withdrawal/death-withdrawals/pages/workflow/death-withdrawal.page";
import {
    completeDeathWithdrawalTaskAction, findDeathWithdrawalBeneficiariesAction,
    findTodayWithdrawalBudgetAction,
    findWithdrawalDocumentChecklistsAction,
    findWithdrawalDocumentsAction,
    findWithdrawalTransactionsAction,
    pickupWithdrawalDocumentAction,
    removeDeathWithdrawalTaskAction
} from "@app/withdrawal/death-withdrawals/store/death-withdrawal.action";
import {
    selectDeathWithdrawal,
    selectDeathWithdrawalBudget,
} from "@app/withdrawal/death-withdrawals/store/death-withdrawal.selector";
import {WithdrawalDocument} from "@app/shared/models/withdrawal-document.model";
import {filter} from "rxjs/operators";

@UntilDestroy()
@Component({
    selector: 'lcms-death-withdrawal-draft-page',
    templateUrl: './death-withdrawal-draft.page.html',
})
export class DeathWithdrawalDraftPage extends DeathWithdrawalPage implements OnInit, AfterViewInit {

    override ngOnInit() {
        this.deathWithdrawal$ = this.store.pipe(select(selectDeathWithdrawal));
        this.deathWithdrawalBudget$ = this.store.pipe(select(selectDeathWithdrawalBudget));
        this.deathWithdrawal$.pipe(
            untilDestroyed(this),
            filter(withdrawal => withdrawal.id != null && withdrawal.id != 0))
            .subscribe(withdrawal => {
                this.deathWithdrawal = withdrawal;
                if (this.deathWithdrawal && this.deathWithdrawal.referenceNo) {
                    this.store.dispatch(findDeathWithdrawalBeneficiariesAction(this.deathWithdrawal));
                    this.store.dispatch(findTodayWithdrawalBudgetAction());
                    this.store.dispatch(findWithdrawalDocumentsAction(this.deathWithdrawal));
                    this.store.dispatch(findWithdrawalDocumentChecklistsAction(this.deathWithdrawal));
                    this.store.dispatch(findWithdrawalTransactionsAction(this.deathWithdrawal));
                    this.initializeActionMenu();
                    this.initializePrintMenu();
                }
            });

        this.states = [
            {status: 'DRAFT', current: false},
            {status: 'REGISTER', current: true},
            {status: 'VERIFY', current: false},
            {status: 'CHECK', current: false},
            {status: 'APPROVE', current: false}
        ];
    }

    override ngAfterViewInit() {
    }

    initializePrintMenu() {
        this.printMenuItems = [
            {
                id: 'print',
                label: 'Print',
                command: (e) => this.downloadOrder()
            },
            {
                id: 'print',
                label: 'Print',
                command: (e) => this.downloadOrder()
            },
        ];
    }

    initializeActionMenu() {
        this.actionMenuItems = [
            {
                id: 'removeTask',
                label: 'Remove Task',
                command: (e) => this.removeTask({removeComment: 'Removed'})
            },
            {
                id: 'edit',
                label: 'Edit',
                command: (e) => this.showEditorDialog()
            },
            {
                id: 'pickup',
                label: 'Pickup',
                command: (e) => this.doPickup()
            },
            {
                id: 'compare',
                label: 'Doc vs Data',
                command: (e) => this.doPickup()
            },
        ];
    }

    setupActionMenu() {
    }


    onShowMenu(event: MouseEvent, contextMenu: ContextMenu): void {
        event.stopPropagation();
        event.preventDefault();
        if (contextMenu?.model?.length !== 0) {
            contextMenu?.show(event);
        }
    }

    downloadOrder() {
    }

    completeTask() {
        console.log(this.deathWithdrawalTask);
        this.confirmationService.confirm({
            message: 'Are sure you want to perform this action?',
            header: 'Confirm',
            icon: 'pi pi-exclamation-triangle',
            accept: () => {
                this.store.dispatch(completeDeathWithdrawalTaskAction({taskId: this.deathWithdrawalTask.taskId}));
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

    doPickup(): void {
        this.store.dispatch(pickupWithdrawalDocumentAction(this.deathWithdrawal));
    }

    viewDocument(document: WithdrawalDocument): void {
    }
}
