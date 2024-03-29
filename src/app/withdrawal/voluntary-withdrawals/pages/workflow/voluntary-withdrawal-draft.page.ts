import {AfterViewInit, Component, OnInit} from '@angular/core';
import {TaskRemover} from '@app/shared/models/task-remover.model';
import {ContextMenu} from 'primeng/contextmenu';
import {select} from '@ngrx/store';
import {UntilDestroy, untilDestroyed} from '@ngneat/until-destroy';
import {VoluntaryWithdrawalPage} from "@app/withdrawal/voluntary-withdrawals/pages/workflow/voluntary-withdrawal.page";
import {
    completeVoluntaryWithdrawalTaskAction,
    findTodayWithdrawalBudgetAction,
    findWithdrawalDocumentChecklistsAction,
    findWithdrawalDocumentsAction,
    findWithdrawalTransactionsAction,
    pickupWithdrawalDocumentAction,
    removeVoluntaryWithdrawalTaskAction
} from "@app/withdrawal/voluntary-withdrawals/store/voluntary-withdrawal.action";
import {
    selectVoluntaryWithdrawal,
    selectVoluntaryWithdrawalBudget,
} from "@app/withdrawal/voluntary-withdrawals/store/voluntary-withdrawal.selector";
import {WithdrawalDocument} from "@app/shared/models/withdrawal-document.model";

@UntilDestroy()
@Component({
    selector: 'lcms-voluntary-withdrawal-draft-page',
    templateUrl: './voluntary-withdrawal-draft.page.html',
})
export class VoluntaryWithdrawalDraftPage extends VoluntaryWithdrawalPage implements OnInit, AfterViewInit {

    override ngOnInit() {
        this.voluntaryWithdrawal$ = this.store.pipe(select(selectVoluntaryWithdrawal));
        this.voluntaryWithdrawalBudget$ = this.store.pipe(select(selectVoluntaryWithdrawalBudget));
        this.voluntaryWithdrawal$.pipe(untilDestroyed(this)).subscribe(withdrawal => {
            console.log(this.voluntaryWithdrawal);
            this.voluntaryWithdrawal = withdrawal;
            if (this.voluntaryWithdrawal && this.voluntaryWithdrawal.referenceNo) {
                this.store.dispatch(findTodayWithdrawalBudgetAction());
                this.store.dispatch(findWithdrawalDocumentsAction(this.voluntaryWithdrawal));
                this.store.dispatch(findWithdrawalDocumentChecklistsAction(this.voluntaryWithdrawal));
                this.store.dispatch(findWithdrawalTransactionsAction(this.voluntaryWithdrawal));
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
        console.log(this.voluntaryWithdrawalTask);
        this.confirmationService.confirm({
            message: 'Are sure you want to perform this action?',
            header: 'Confirm',
            icon: 'pi pi-exclamation-triangle',
            accept: () => {
                this.store.dispatch(completeVoluntaryWithdrawalTaskAction({taskId: this.voluntaryWithdrawalTask.taskId}));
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
                this.store.dispatch(removeVoluntaryWithdrawalTaskAction({
                    taskId: this.voluntaryWithdrawalTask.taskId,
                    body: val
                }));
            }
        });
    }

    doPickup(): void {
        this.store.dispatch(pickupWithdrawalDocumentAction(this.voluntaryWithdrawal));
    }

    viewDocument(document: WithdrawalDocument): void {
    }
}
