import {AfterViewInit, Component, OnInit} from '@angular/core';
import {TaskRemover} from '@app/shared/models/task-remover.model';
import {ContextMenu} from 'primeng/contextmenu';
import {select} from '@ngrx/store';
import {UntilDestroy, untilDestroyed} from '@ngneat/until-destroy';
import {ProgramWithdrawalPage} from "@app/withdrawal/program-withdrawals/pages/workflow/program-withdrawal.page";
import {
    completeProgramWithdrawalTaskAction,
    findTodayWithdrawalBudgetAction,
    findWithdrawalDocumentChecklistsAction,
    findWithdrawalDocumentsAction,
    findWithdrawalTransactionsAction,
    pickupWithdrawalDocumentAction,
    removeProgramWithdrawalTaskAction
} from "@app/withdrawal/program-withdrawals/store/program-withdrawal.action";
import {
    selectProgramWithdrawal,
    selectProgramWithdrawalBudget,
} from "@app/withdrawal/program-withdrawals/store/program-withdrawal.selector";
import {WithdrawalDocument} from "@app/shared/models/withdrawal-document.model";

@UntilDestroy()
@Component({
    selector: 'lcms-program-withdrawal-draft-page',
    templateUrl: './program-withdrawal-draft.page.html',
})
export class ProgramWithdrawalDraftPage extends ProgramWithdrawalPage implements OnInit, AfterViewInit {

    override ngOnInit() {
        this.programWithdrawal$ = this.store.pipe(select(selectProgramWithdrawal));
        this.programWithdrawalBudget$ = this.store.pipe(select(selectProgramWithdrawalBudget));
        this.programWithdrawal$.pipe(untilDestroyed(this)).subscribe(withdrawal => {
            console.log(this.programWithdrawal);
            this.programWithdrawal = withdrawal;
            if (this.programWithdrawal && this.programWithdrawal.referenceNo) {
                this.store.dispatch(findTodayWithdrawalBudgetAction());
                this.store.dispatch(findWithdrawalDocumentsAction(this.programWithdrawal));
                this.store.dispatch(findWithdrawalDocumentChecklistsAction(this.programWithdrawal));
                this.store.dispatch(findWithdrawalTransactionsAction(this.programWithdrawal));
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
        console.log(this.programWithdrawalTask);
        this.confirmationService.confirm({
            message: 'Are sure you want to perform this action?',
            header: 'Confirm',
            icon: 'pi pi-exclamation-triangle',
            accept: () => {
                this.store.dispatch(completeProgramWithdrawalTaskAction({taskId: this.programWithdrawalTask.taskId}));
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
                this.store.dispatch(removeProgramWithdrawalTaskAction({
                    taskId: this.programWithdrawalTask.taskId,
                    body: val
                }));
            }
        });
    }

    doPickup(): void {
        this.store.dispatch(pickupWithdrawalDocumentAction(this.programWithdrawal));
    }

    viewDocument(document: WithdrawalDocument): void {
    }
}
