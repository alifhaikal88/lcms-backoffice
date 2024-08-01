import {AfterViewInit, Component, OnInit} from '@angular/core';
import {ReferralPaymentPage} from '@app/payment/referral-payments/pages/workflow/referral-payment.page';
import {
    completeReferralPaymentTaskAction,
    findPaymentTransactionsAction,
    findReferralPaymentRecipientsAction,
    removeReferralPaymentTaskAction
} from '@app/payment/referral-payments/store/referral-payment.action';
import {TaskRemover} from '@app/shared/models/task-remover.model';
import {ContextMenu} from 'primeng/contextmenu';
import {select} from '@ngrx/store';
import {
    selectReferralPayment,
    selectReferralPaymentRecipients,
    selectReferralPaymentTransactions,
} from '@app/payment/referral-payments/store/referral-payment.selector';
import {UntilDestroy, untilDestroyed} from '@ngneat/until-destroy';

@UntilDestroy()
@Component({
    selector: 'lcms-referral-payment-draft-page',
    templateUrl: './referral-payment-draft.page.html',
})
export class ReferralPaymentDraftPage extends ReferralPaymentPage implements OnInit, AfterViewInit {

    override ngOnInit() {
        this.referralPayment$ = this.store.pipe(select(selectReferralPayment));
        this.referralPaymentRecipients$ = this.store.pipe(select(selectReferralPaymentRecipients));
        this.referralPaymentTransactions$ = this.store.pipe(select(selectReferralPaymentTransactions));

        this.referralPayment$.pipe(untilDestroyed(this)).subscribe(journal => {
            console.log(this.referralPayment);
            this.referralPayment = journal;
            if (this.referralPayment && this.referralPayment.referenceNo) {
                this.store.dispatch(findReferralPaymentRecipientsAction(this.referralPayment));
                this.store.dispatch(findPaymentTransactionsAction(this.referralPayment));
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
                this.store.dispatch(completeReferralPaymentTaskAction({taskId: this.referralPaymentTask.taskId}));
            }
        });
    }

    removeTask(val: TaskRemover) {
        this.confirmationService.confirm({
            message: 'Are sure you want to perform this action?',
            header: 'Confirm',
            icon: 'pi pi-exclamation-triangle',
            accept: () => {
                this.store.dispatch(removeReferralPaymentTaskAction({
                    taskId: this.referralPaymentTask.taskId,
                    body: val
                }));
            }
        });
    }

}
