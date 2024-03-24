import {AfterViewInit, Component, OnInit} from '@angular/core';
import {TaskRemover} from '@app/shared/models/task-remover.model';
import {ContextMenu} from 'primeng/contextmenu';
import {select} from '@ngrx/store';
import {UntilDestroy, untilDestroyed} from '@ngneat/until-destroy';
import {EosWithdrawalPage} from "@app/withdrawal/eos-withdrawals/pages/workflow/eos-withdrawal.page";
import {
    completeEosWithdrawalTaskAction,
    findTodayWithdrawalBudgetAction,
    findWithdrawalDocumentChecklistsAction,
    findWithdrawalDocumentsAction,
    findWithdrawalTransactionsAction,
    pickupWithdrawalDocumentAction,
    removeEosWithdrawalTaskAction
} from "@app/withdrawal/eos-withdrawals/store/eos-withdrawal.action";
import {
    selectEosWithdrawal,
    selectEosWithdrawalBudget,
} from "@app/withdrawal/eos-withdrawals/store/eos-withdrawal.selector";
import {WithdrawalDocument} from "@app/shared/models/withdrawal-document.model";

@UntilDestroy()
@Component({
    selector: 'lcms-eos-withdrawal-draft-page',
    templateUrl: './eos-withdrawal-draft.page.html',
})
export class EosWithdrawalDraftPage extends EosWithdrawalPage implements OnInit, AfterViewInit {

    override ngOnInit() {
        this.eosWithdrawal$ = this.store.pipe(select(selectEosWithdrawal));
        this.eosWithdrawalBudget$ = this.store.pipe(select(selectEosWithdrawalBudget));
        this.eosWithdrawal$.pipe(untilDestroyed(this)).subscribe(withdrawal => {
            console.log(this.eosWithdrawal);
            this.eosWithdrawal = withdrawal;
            if (this.eosWithdrawal && this.eosWithdrawal.referenceNo) {
                this.store.dispatch(findTodayWithdrawalBudgetAction());
                this.store.dispatch(findWithdrawalDocumentsAction(this.eosWithdrawal));
                this.store.dispatch(findWithdrawalDocumentChecklistsAction(this.eosWithdrawal));
                this.store.dispatch(findWithdrawalTransactionsAction(this.eosWithdrawal));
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
        console.log(this.eosWithdrawalTask);
        this.confirmationService.confirm({
            message: 'Are sure you want to perform this action?',
            header: 'Confirm',
            icon: 'pi pi-exclamation-triangle',
            accept: () => {
                this.store.dispatch(completeEosWithdrawalTaskAction({taskId: this.eosWithdrawalTask.taskId}));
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
                this.store.dispatch(removeEosWithdrawalTaskAction({
                    taskId: this.eosWithdrawalTask.taskId,
                    body: val
                }));
            }
        });
    }

    doPickup(): void {
        this.store.dispatch(pickupWithdrawalDocumentAction(this.eosWithdrawal));
    }

    viewDocument(document: WithdrawalDocument): void {
    }
}
