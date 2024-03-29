import {AfterViewInit, Component, OnInit} from '@angular/core';
import {TaskRemover} from '@app/shared/models/task-remover.model';
import {ContextMenu} from 'primeng/contextmenu';
import {select} from '@ngrx/store';
import {UntilDestroy, untilDestroyed} from '@ngneat/until-destroy';
import {FiftyWithdrawalPage} from "@app/withdrawal/fifty-withdrawals/pages/workflow/fifty-withdrawal.page";
import {
    completeFiftyWithdrawalTaskAction,
    findTodayWithdrawalBudgetAction,
    findWithdrawalDocumentChecklistsAction,
    findWithdrawalDocumentsAction,
    findWithdrawalTransactionsAction,
    pickupWithdrawalDocumentAction,
    removeFiftyWithdrawalTaskAction
} from "@app/withdrawal/fifty-withdrawals/store/fifty-withdrawal.action";
import {
    selectFiftyWithdrawal,
    selectFiftyWithdrawalBudget,
} from "@app/withdrawal/fifty-withdrawals/store/fifty-withdrawal.selector";
import {WithdrawalDocument} from "@app/shared/models/withdrawal-document.model";

@UntilDestroy()
@Component({
    selector: 'lcms-fifty-withdrawal-draft-page',
    templateUrl: './fifty-withdrawal-draft.page.html',
})
export class FiftyWithdrawalDraftPage extends FiftyWithdrawalPage implements OnInit, AfterViewInit {

    override ngOnInit() {
        this.fiftyWithdrawal$ = this.store.pipe(select(selectFiftyWithdrawal));
        this.fiftyWithdrawalBudget$ = this.store.pipe(select(selectFiftyWithdrawalBudget));
        this.fiftyWithdrawal$.pipe(untilDestroyed(this)).subscribe(withdrawal => {
            console.log(this.fiftyWithdrawal);
            this.fiftyWithdrawal = withdrawal;
            if (this.fiftyWithdrawal && this.fiftyWithdrawal.referenceNo) {
                this.store.dispatch(findTodayWithdrawalBudgetAction());
                this.store.dispatch(findWithdrawalDocumentsAction(this.fiftyWithdrawal));
                this.store.dispatch(findWithdrawalDocumentChecklistsAction(this.fiftyWithdrawal));
                this.store.dispatch(findWithdrawalTransactionsAction(this.fiftyWithdrawal));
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
        console.log(this.fiftyWithdrawalTask);
        this.confirmationService.confirm({
            message: 'Are sure you want to perform this action?',
            header: 'Confirm',
            icon: 'pi pi-exclamation-triangle',
            accept: () => {
                this.store.dispatch(completeFiftyWithdrawalTaskAction({taskId: this.fiftyWithdrawalTask.taskId}));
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
                this.store.dispatch(removeFiftyWithdrawalTaskAction({
                    taskId: this.fiftyWithdrawalTask.taskId,
                    body: val
                }));
            }
        });
    }

    doPickup(): void {
        this.store.dispatch(pickupWithdrawalDocumentAction(this.fiftyWithdrawal));
    }

    viewDocument(document: WithdrawalDocument): void {
    }
}
