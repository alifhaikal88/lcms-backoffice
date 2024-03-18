import {AfterViewInit, Component, OnInit} from '@angular/core';
import {TaskRemover} from '@app/shared/models/task-remover.model';
import {ContextMenu} from 'primeng/contextmenu';
import {select} from '@ngrx/store';
import {UntilDestroy, untilDestroyed} from '@ngneat/until-destroy';
import {HousingWithdrawalPage} from "@app/withdrawal/housing-withdrawals/pages/workflow/housing-withdrawal.page";
import {
    completeHousingWithdrawalTaskAction,
    findTodayWithdrawalBudgetAction,
    findWithdrawalDocumentChecklistsAction,
    findWithdrawalDocumentsAction,
    findWithdrawalTransactionsAction,
    pickupWithdrawalDocumentAction,
    removeHousingWithdrawalTaskAction
} from "@app/withdrawal/housing-withdrawals/store/housing-withdrawal.action";
import {
    selectHousingWithdrawal,
    selectHousingWithdrawalBudget,
} from "@app/withdrawal/housing-withdrawals/store/housing-withdrawal.selector";
import {WithdrawalDocument} from "@app/shared/models/withdrawal-document.model";

@UntilDestroy()
@Component({
    selector: 'lcms-housing-withdrawal-draft-page',
    templateUrl: './housing-withdrawal-draft.page.html',
})
export class HousingWithdrawalDraftPage extends HousingWithdrawalPage implements OnInit, AfterViewInit {

    override ngOnInit() {
        this.housingWithdrawal$ = this.store.pipe(select(selectHousingWithdrawal));
        this.housingWithdrawalBudget$ = this.store.pipe(select(selectHousingWithdrawalBudget));
        this.housingWithdrawal$.pipe(untilDestroyed(this)).subscribe(withdrawal => {
            console.log(this.housingWithdrawal);
            this.housingWithdrawal = withdrawal;
            if (this.housingWithdrawal && this.housingWithdrawal.referenceNo) {
                this.store.dispatch(findTodayWithdrawalBudgetAction());
                this.store.dispatch(findWithdrawalDocumentsAction(this.housingWithdrawal));
                this.store.dispatch(findWithdrawalDocumentChecklistsAction(this.housingWithdrawal));
                this.store.dispatch(findWithdrawalTransactionsAction(this.housingWithdrawal));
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
        console.log(this.housingWithdrawalTask);
        this.confirmationService.confirm({
            message: 'Are sure you want to perform this action?',
            header: 'Confirm',
            icon: 'pi pi-exclamation-triangle',
            accept: () => {
                this.store.dispatch(completeHousingWithdrawalTaskAction({taskId: this.housingWithdrawalTask.taskId}));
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
                this.store.dispatch(removeHousingWithdrawalTaskAction({
                    taskId: this.housingWithdrawalTask.taskId,
                    body: val
                }));
            }
        });
    }

    doPickup(): void {
        this.store.dispatch(pickupWithdrawalDocumentAction(this.housingWithdrawal));
    }

    viewDocument(document: WithdrawalDocument): void {
    }
}
