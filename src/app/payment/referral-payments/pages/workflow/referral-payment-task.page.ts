import {
    Component,
    ComponentRef,
    Input,
    OnChanges,
    OnDestroy,
    SimpleChange,
    ViewChild,
    ViewContainerRef
} from '@angular/core';
import {FlowState} from '@app/shared/models/flow-state.enum';
import {ReferralPaymentDraftPage} from '@app/payment/referral-payments/pages/workflow/referral-payment-draft.page';
import {Store} from '@ngrx/store';
import {ReferralPaymentTaskSummary} from '@app/shared/models/referral-payment.model';
import {ReferralPaymentState} from '@app/payment/referral-payments/store/referral-payment.state';
import {
    loadReferralPaymentAction,
    resetReferralPaymentAction
} from '@app/payment/referral-payments/store/referral-payment.action';
import {
    ReferralPaymentRegisterPage
} from "@app/payment/referral-payments/pages/workflow/referral-payment-register.page";
import {ReferralPaymentCheckPage} from "@app/payment/referral-payments/pages/workflow/referral-payment-check.page";

@Component({
    selector: 'lcms-referral-payment-task-page',
    templateUrl: './referral-payment-task.page.html'
})
export class ReferralPaymentTaskPage implements OnDestroy, OnChanges {

    @ViewChild('taskPanel', {read: ViewContainerRef}) taskPanel!: ViewContainerRef;
    @Input() referralPaymentTask!: ReferralPaymentTaskSummary | null;
    componentRef!: ComponentRef<any>;

    constructor(private viewContainerRef: ViewContainerRef,
                public store: Store<ReferralPaymentState>) {
    }

    ngOnChanges(changes: { [propName: string]: SimpleChange }) {
        const change = changes['referralPaymentTask'] as SimpleChange;
        if (change && change.firstChange) {
            console.log(this.referralPaymentTask);
            if (this.referralPaymentTask && this.referralPaymentTask?.flowState !== null) {
                if (this.componentRef) {
                    this.componentRef.destroy();
                }
            }
        } else {
            console.log(this.referralPaymentTask?.flowState)
            if (this.referralPaymentTask?.flowState === FlowState.DRAFTED) {
                console.log(this.referralPaymentTask);
                this.componentRef = this.viewContainerRef.createComponent(ReferralPaymentDraftPage);
            }
            if (this.referralPaymentTask?.flowState === FlowState.REGISTERED) {
                console.log(this.referralPaymentTask);
                this.componentRef = this.viewContainerRef.createComponent(ReferralPaymentRegisterPage);
            }
            if (this.referralPaymentTask?.flowState === FlowState.CHECKED) {
                console.log(this.referralPaymentTask);
                this.componentRef = this.viewContainerRef.createComponent(ReferralPaymentCheckPage);
            }
            this.componentRef.instance.referralPaymentTask = this.referralPaymentTask;
            // if(!this.referralPaymentTask?.document){
            this.store.dispatch(loadReferralPaymentAction(this.referralPaymentTask.document));
            // }
        }
    }

    ngOnDestroy() {
        this.store.dispatch(resetReferralPaymentAction());
        if (this.componentRef) {
            this.componentRef.destroy();
        }
    }
}
