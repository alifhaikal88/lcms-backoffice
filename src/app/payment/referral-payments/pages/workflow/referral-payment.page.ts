import {AfterViewInit, ChangeDetectorRef, Component, Input, OnDestroy, OnInit} from '@angular/core';
import {Observable} from 'rxjs';
import {ConfirmationService, MenuItem} from 'primeng/api';
import {Location} from '@angular/common';
import {AppState} from '@app/core/core.state';
import {select, Store} from '@ngrx/store';
import {FormBuilder, FormGroup} from '@angular/forms';
import {Router} from '@angular/router';
import {ReferralPayment, ReferralPaymentTaskSummary} from '@app/shared/models/referral-payment.model';
import {PaymentService} from '@app/services/payment.service';
import {UntilDestroy} from '@ngneat/until-destroy';
import {TaskQuerier} from '@app/shared/models/task-querier.model';
import {
    addPaymentTransactionAction,
    addReferralPaymentRecipientAction,
    addReferralPaymentRecipientEntryAction,
    deletePaymentTransactionAction,
    deleteReferralPaymentRecipientAction,
    deleteReferralPaymentRecipientEntryAction,
    updatePaymentTransactionAction,
    updateReferralPaymentAction,
    updateReferralPaymentRecipientAction
} from '@app/payment/referral-payments/store/referral-payment.action';
import {ReferralPaymentRecipient} from '@app/shared/models/referral-payment-recipient.model';
import {
    selectReferralPaymentRecipients,
    selectReferralPaymentTransactions,
} from "@app/payment/referral-payments/store/referral-payment.selector";
import {ReferralPaymentRecipientEntry} from "@app/shared/models/referral-payment-recipient-entry.model";
import {PaymentTransaction} from "@app/shared/models/payment-transaction.model";

@UntilDestroy()
@Component({
    selector: 'lcms-referral-payment-page',
    template: ''
})
export class ReferralPaymentPage implements OnInit, OnDestroy, AfterViewInit {
    @Input() referralPaymentTask!: ReferralPaymentTaskSummary;
    mainForm: FormGroup;
    totalAmount = 0;
    referralPayment$!: Observable<ReferralPayment>;
    referralPayment: ReferralPayment | null;
    referralPaymentRecipients$!: Observable<ReferralPaymentRecipient[]>;
    referralPaymentTransactions$!: Observable<PaymentTransaction[]>;
    displayEditorDialog = false;
    displayRecipientEditorDialog = false;
    displayRecipientEntryEditorDialog = false;
    displayTransactionEditorDialog = false;
    displayAboutDialog = false;
    displayRemoveDialog = false;
    displayQueryDialog = false;
    selectedRecipient: ReferralPaymentRecipient | null = null;
    selectedTransaction: PaymentTransaction | null = null;
    actionMenuItems: MenuItem[] = [];
    printMenuItems: MenuItem[] = [];
    states: any[] = [];

    constructor(public confirmationService: ConfirmationService,
                public paymentService: PaymentService,
                public fb: FormBuilder,
                public store: Store<AppState>,
                public cdr: ChangeDetectorRef,
                public location: Location,
                public router: Router) {
        this.referralPayment = null;
        this.referralPaymentRecipients$ = this.store.pipe(select(selectReferralPaymentRecipients));
        this.referralPaymentTransactions$ = this.store.pipe(select(selectReferralPaymentTransactions));
    }

    ngOnInit() {
    }

    queryTask(val: TaskQuerier) {
        // this.store.dispatch(
        //     queryReferralPaymentTaskAction({
        //         taskId: this.ReferralPaymentTask.taskId,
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


    onUpdate(referralPayment: ReferralPayment) {
        this.confirmationService.confirm({
            message: 'Are sure you want to perform this action?',
            header: 'Confirm',
            icon: 'pi pi-exclamation-triangle',
            accept: () => {
                this.store.dispatch(updateReferralPaymentAction(referralPayment));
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

    addRecipient() {
        this.selectedRecipient = null;
        this.showRecipientEditor();
    }

    editRecipient(recipient: ReferralPaymentRecipient) {
        this.selectedRecipient = recipient;
        this.showRecipientEditor();
    }

    deleteRecipient(recipient: ReferralPaymentRecipient) {
        this.selectedRecipient = recipient;
        this.showRecipientEditor();
    }

    showRecipientEditor(): void {
        this.displayRecipientEditorDialog = true;
    }

    hideRecipientEditor(): void {
        this.displayRecipientEditorDialog = false;
    }

    onAddRecipient(recipient: ReferralPaymentRecipient): void {
        this.store.dispatch(addReferralPaymentRecipientAction({payment: this.referralPayment, recipient: recipient}));
    }

    onUpdateRecipient(recipient: ReferralPaymentRecipient): void {
        this.store.dispatch(updateReferralPaymentRecipientAction({
            payment: this.referralPayment,
            recipient: recipient
        }));
    }

    onDeleteRecipient(recipient: ReferralPaymentRecipient): void {
        this.confirmationService.confirm({
            message: 'Are you sure that you want to perform this action?',
            header: 'Delete recipient',
            accept: () => {
                this.store.dispatch(deleteReferralPaymentRecipientAction({
                    payment: this.referralPayment,
                    recipient: recipient
                }));
                this.hideRecipientEditor();
            }
        });
    }

    addRecipientEntry(recipient: ReferralPaymentRecipient) {
        this.selectedRecipient = recipient;
        this.showRecipientEntryEditor();
    }

    showRecipientEntryEditor(): void {
        this.displayRecipientEntryEditorDialog = true;
    }

    hideRecipientEntryEditor(): void {
        this.displayRecipientEntryEditorDialog = false;
    }

    onAddRecipientEntry(entry: ReferralPaymentRecipientEntry): void {
        console.log(entry);
        this.store.dispatch(addReferralPaymentRecipientEntryAction({
            payment: this.referralPayment,
            recipient: this.selectedRecipient,
            entry: entry
        }));
    }

    onDeleteRecipientEntry(entry: ReferralPaymentRecipientEntry): void {
        this.confirmationService.confirm({
            message: 'Are you sure that you want to perform this action?',
            header: 'Delete recipientEntry',
            accept: () => {
                this.store.dispatch(deleteReferralPaymentRecipientEntryAction({
                    payment: this.referralPayment,
                    recipient: this.selectedRecipient,
                    entry: entry
                }));
                this.hideRecipientEntryEditor();
            }
        });
    }

    addTransaction() {
        this.selectedTransaction = null;
        this.showTransactionEditor();
    }

    editTransaction(transaction: PaymentTransaction) {
        this.selectedTransaction = transaction;
        this.showTransactionEditor();
    }

    showTransactionEditor(): void {
        this.displayTransactionEditorDialog = true;
    }

    hideTransactionEditor(): void {
        this.displayTransactionEditorDialog = false;
    }

    onAddTransaction(transaction: PaymentTransaction): void {
        this.store.dispatch(addPaymentTransactionAction({
            payment: this.referralPayment,
            transaction: transaction
        }));
    }

    onUpdateTransaction(transaction: PaymentTransaction): void {
        this.store.dispatch(updatePaymentTransactionAction({
            payment: this.referralPayment,
            transaction: transaction
        }));
    }

    onDeleteTransaction(transaction: PaymentTransaction): void {
        this.confirmationService.confirm({
            message: 'Are you sure that you want to perform this action?',
            header: 'Delete transaction',
            accept: () => {
                this.store.dispatch(deletePaymentTransactionAction({
                    payment: this.referralPayment,
                    transaction: transaction
                }));
                this.hideTransactionEditor();
            }
        });
    }

    goBack() {
        this.location.back();
    }

    back() {
        this.router.navigate(['payment/referral-payments/inbox/assigned']);
    }

    ngAfterViewInit() {
    }

    ngOnDestroy() {
    }
}

