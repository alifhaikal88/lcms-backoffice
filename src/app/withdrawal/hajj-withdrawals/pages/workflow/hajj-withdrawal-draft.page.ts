import {AfterViewInit, Component, OnInit} from '@angular/core';
import {TaskRemover} from '@app/shared/models/task-remover.model';
import {ContextMenu} from 'primeng/contextmenu';
import {select} from '@ngrx/store';
import {UntilDestroy, untilDestroyed} from '@ngneat/until-destroy';
import {HajjWithdrawalPage} from "@app/withdrawal/hajj-withdrawals/pages/workflow/hajj-withdrawal.page";
import {
    completeHajjWithdrawalTaskAction,
    findTodayWithdrawalBudgetAction,
    findWithdrawalDocumentChecklistsAction,
    findWithdrawalDocumentsAction,
    findWithdrawalTransactionsAction,
    pickupWithdrawalDocumentAction,
    removeHajjWithdrawalTaskAction
} from "@app/withdrawal/hajj-withdrawals/store/hajj-withdrawal.action";
import {
    selectHajjWithdrawal,
    selectHajjWithdrawalBudget,
} from "@app/withdrawal/hajj-withdrawals/store/hajj-withdrawal.selector";
import {WithdrawalDocument} from "@app/shared/models/withdrawal-document.model";

@UntilDestroy()
@Component({
    selector: 'lcms-hajj-withdrawal-draft-page',
    templateUrl: './hajj-withdrawal-draft.page.html',
})
export class HajjWithdrawalDraftPage extends HajjWithdrawalPage implements OnInit, AfterViewInit {

    override ngOnInit() {
        this.hajjWithdrawal$ = this.store.pipe(select(selectHajjWithdrawal));
        this.hajjWithdrawalBudget$ = this.store.pipe(select(selectHajjWithdrawalBudget));
        this.hajjWithdrawal$.pipe(untilDestroyed(this)).subscribe(withdrawal => {
            console.log(this.hajjWithdrawal);
            this.hajjWithdrawal = withdrawal;
            if (this.hajjWithdrawal && this.hajjWithdrawal.referenceNo) {
                this.store.dispatch(findTodayWithdrawalBudgetAction());
                this.store.dispatch(findWithdrawalDocumentsAction(this.hajjWithdrawal));
                this.store.dispatch(findWithdrawalDocumentChecklistsAction(this.hajjWithdrawal));
                this.store.dispatch(findWithdrawalTransactionsAction(this.hajjWithdrawal));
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
        console.log(this.hajjWithdrawalTask);
        this.confirmationService.confirm({
            message: 'Are sure you want to perform this action?',
            header: 'Confirm',
            icon: 'pi pi-exclamation-triangle',
            accept: () => {
                this.store.dispatch(completeHajjWithdrawalTaskAction({taskId: this.hajjWithdrawalTask.taskId}));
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
                this.store.dispatch(removeHajjWithdrawalTaskAction({
                    taskId: this.hajjWithdrawalTask.taskId,
                    body: val
                }));
            }
        });
    }

    doPickup(): void {
        this.store.dispatch(pickupWithdrawalDocumentAction(this.hajjWithdrawal));
    }

    viewDocument(document: WithdrawalDocument): void {
    }
}
