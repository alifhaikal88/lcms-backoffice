import {AfterViewInit, ChangeDetectorRef, Component, Input, OnDestroy, OnInit} from '@angular/core';
import {Observable} from 'rxjs';
import {ConfirmationService, MenuItem} from 'primeng/api';
import {Location} from '@angular/common';
import {AppState} from '@app/core/core.state';
import {select, Store} from '@ngrx/store';
import {FormBuilder, FormGroup} from '@angular/forms';
import {Router} from '@angular/router';
import {PartnerPayment, PartnerPaymentTaskSummary} from '@app/shared/models/partner-payment.model';
import {PaymentService} from '@app/services/payment.service';
import {UntilDestroy} from '@ngneat/until-destroy';
import {TaskQuerier} from '@app/shared/models/task-querier.model';
import {updatePartnerPaymentAction,} from '@app/payment/partner-payments/store/partner-payment.action';
import {PartnerPaymentTransaction} from "@app/shared/models/partner-payment-transaction.model";
import {selectPartnerPaymentTransactions} from "@app/payment/partner-payments/store/partner-payment.selector";
import {PartnerPaymentWithdrawal} from "@app/shared/models/partner-payment-withdrawal.model";

@UntilDestroy()
@Component({
    selector: 'lcms-partner-payment-page',
    template: ''
})
export class PartnerPaymentPage implements OnInit, OnDestroy, AfterViewInit {
    @Input() partnerPaymentTask!: PartnerPaymentTaskSummary;
    mainForm: FormGroup;
    totalAmount = 0;
    partnerPayment$!: Observable<PartnerPayment>;
    partnerPayment: PartnerPayment | null;
    partnerPaymentWithdrawals$!: Observable<PartnerPaymentWithdrawal[]>;
    partnerPaymentTransactions$!: Observable<PartnerPaymentTransaction[]>;
    displayEditorDialog = false;
    displayRecipientEditorDialog = false;
    displayAboutDialog = false;
    displayRemoveDialog = false;
    displayQueryDialog = false;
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
        this.partnerPayment = null;
        this.partnerPaymentTransactions$ = this.store.pipe(select(selectPartnerPaymentTransactions));
    }

    ngOnInit() {
    }

    queryTask(val: TaskQuerier) {
        // this.store.dispatch(
        //     queryPartnerPaymentTaskAction({
        //         taskId: this.PartnerPaymentTask.taskId,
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


    onUpdate(partnerPayment: PartnerPayment) {
        this.confirmationService.confirm({
            message: 'Are sure you want to perform this action?',
            header: 'Confirm',
            icon: 'pi pi-exclamation-triangle',
            accept: () => {
                this.store.dispatch(updatePartnerPaymentAction(partnerPayment));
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

    goBack() {
        this.location.back();
    }

    back() {
        this.router.navigate(['payment/partner-payments/inbox/assigned']);
    }

    ngAfterViewInit() {
    }

    ngOnDestroy() {
    }
}

