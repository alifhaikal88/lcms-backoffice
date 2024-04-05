import {AfterViewInit, Component, OnInit} from '@angular/core';
import {PartnerPaymentPage} from '@app/payment/partner-payments/pages/workflow/partner-payment.page';
import {
    completePartnerPaymentTaskAction,
    findPartnerPaymentTransactionsAction, findPartnerPaymentWithdrawalsAction,
    removePartnerPaymentTaskAction
} from '@app/payment/partner-payments/store/partner-payment.action';
import {TaskRemover} from '@app/shared/models/task-remover.model';
import {ContextMenu} from 'primeng/contextmenu';
import {select} from '@ngrx/store';
import {
    selectPartnerPayment,
    selectPartnerPaymentTransactions, selectPartnerPaymentWithdrawals,
} from '@app/payment/partner-payments/store/partner-payment.selector';
import {UntilDestroy, untilDestroyed} from '@ngneat/until-destroy';

@UntilDestroy()
@Component({
    selector: 'lcms-partner-payment-draft-page',
    templateUrl: './partner-payment-draft.page.html',
})
export class PartnerPaymentDraftPage extends PartnerPaymentPage implements OnInit, AfterViewInit {

    override ngOnInit() {
        this.partnerPayment$ = this.store.pipe(select(selectPartnerPayment));
        this.partnerPaymentWithdrawals$ = this.store.pipe(select(selectPartnerPaymentWithdrawals));
        this.partnerPaymentTransactions$ = this.store.pipe(select(selectPartnerPaymentTransactions));

        this.partnerPayment$.pipe(untilDestroyed(this)).subscribe(journal => {
            console.log(this.partnerPayment);
            this.partnerPayment = journal;
            if (this.partnerPayment && this.partnerPayment.referenceNo) {
                this.store.dispatch(findPartnerPaymentWithdrawalsAction(this.partnerPayment));
                this.store.dispatch(findPartnerPaymentTransactionsAction(this.partnerPayment));
                this.initializeActionMenu();
                this.initializePrintMenu();
            }
        });

        this.states = [
            {status: 'DRAFT', current: false},
            {status: 'REGISTER', current: true},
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
        this.confirmationService.confirm({
            message: 'Are sure you want to perform this action?',
            header: 'Confirm',
            icon: 'pi pi-exclamation-triangle',
            accept: () => {
                this.store.dispatch(completePartnerPaymentTaskAction({taskId: this.partnerPaymentTask.taskId}));
            }
        });
    }

    removeTask(val: TaskRemover) {
        this.confirmationService.confirm({
            message: 'Are sure you want to perform this action?',
            header: 'Confirm',
            icon: 'pi pi-exclamation-triangle',
            accept: () => {
                this.store.dispatch(removePartnerPaymentTaskAction({
                    taskId: this.partnerPaymentTask.taskId,
                    body: val
                }));
            }
        });
    }

}
