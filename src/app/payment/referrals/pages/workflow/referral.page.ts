import {AfterViewInit, ChangeDetectorRef, Component, Input, OnDestroy, OnInit} from '@angular/core';
import {Observable} from 'rxjs';
import {ConfirmationService, MenuItem} from 'primeng/api';
import {Location} from '@angular/common';
import {AppState} from '@app/core/core.state';
import {select, Store} from '@ngrx/store';
import {FormBuilder, FormGroup} from '@angular/forms';
import {Router} from '@angular/router';
import {Referral, ReferralTaskSummary} from '@app/shared/models/referral.model';
import {PaymentService} from '@app/services/payment.service';
import {UntilDestroy} from '@ngneat/until-destroy';
import {TaskQuerier} from '@app/shared/models/task-querier.model';
import {
    addReferralRecipientAction,
    deleteReferralRecipientAction,
    updateReferralAction,
    updateReferralRecipientAction
} from '@app/payment/referrals/store/referral.action';
import {ReferralRecipient} from '@app/shared/models/referral-recipient.model';
import {
    selectReferralRecipients,
    selectReferralTransactions
} from "@app/payment/referrals/store/referral.selector";
import {ReferralRecipientTransaction} from "@app/shared/models/referral-recipient-transaction.model";

@UntilDestroy()
@Component({
    selector: 'lcms-referral-page',
    template: ''
})
export class ReferralPage implements OnInit, OnDestroy, AfterViewInit {
    @Input() referralTask!: ReferralTaskSummary;
    mainForm: FormGroup;
    totalAmount = 0;
    referral$!: Observable<Referral>;
    referral: Referral | null;
    referralRecipients$!: Observable<ReferralRecipient[]>;
    referralTransactions$!: Observable<ReferralRecipientTransaction[]>;
    displayEditorDialog = false;
    displayRecipientEditorDialog = false;
    displayAboutDialog = false;
    displayRemoveDialog = false;
    displayQueryDialog = false;
    selectedRecipient: ReferralRecipient | null = null;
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
        this.referral = null;
        this.referralRecipients$ = this.store.pipe(select(selectReferralRecipients));
        this.referralTransactions$ = this.store.pipe(select(selectReferralTransactions));
    }

    ngOnInit() {
    }

    queryTask(val: TaskQuerier) {
        // this.store.dispatch(
        //     queryReferralTaskAction({
        //         taskId: this.ReferralTask.taskId,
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


    onUpdate(referral: Referral) {
        this.confirmationService.confirm({
            message: 'Are sure you want to perform this action?',
            header: 'Confirm',
            icon: 'pi pi-exclamation-triangle',
            accept: () => {
                this.store.dispatch(updateReferralAction(referral));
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

    editRecipient(recipient: ReferralRecipient) {
        this.selectedRecipient = recipient;
        this.showRecipientEditor();
    }

    showRecipientEditor(): void {
        this.displayRecipientEditorDialog = true;
    }

    hideRecipientEditor(): void {
        this.displayRecipientEditorDialog = false;
    }

    onAddRecipient(recipient: ReferralRecipient): void {
        this.store.dispatch(addReferralRecipientAction({referral: this.referral, recipient: recipient}));
    }

    onUpdateRecipient(recipient: ReferralRecipient): void {
        this.store.dispatch(updateReferralRecipientAction({referral: this.referral, recipient: recipient}));
    }

    onDeleteRecipient(recipient: ReferralRecipient): void {
        this.confirmationService.confirm({
            message: 'Are you sure that you want to perform this action?',
            header: 'Delete recipient',
            accept: () => {
                this.store.dispatch(deleteReferralRecipientAction({
                    referral: this.referral,
                    recipient: recipient
                }));
                this.hideRecipientEditor();
            }
        });
    }

    goBack() {
        this.location.back();
    }

    back() {
        this.router.navigate(['payment/referrals/inbox/assigned']);
    }

    ngAfterViewInit() {
    }

    ngOnDestroy() {
    }
}

