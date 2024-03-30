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
import {PartnerPaymentDraftPage} from '@app/payment/partner-payments/pages/workflow/partner-payment-draft.page';
import {Store} from '@ngrx/store';
import {PartnerPaymentTaskSummary} from '@app/shared/models/partner-payment.model';
import {PartnerPaymentState} from '@app/payment/partner-payments/store/partner-payment.state';
import {
    loadPartnerPaymentAction,
    resetPartnerPaymentAction
} from '@app/payment/partner-payments/store/partner-payment.action';

@Component({
    selector: 'lcms-partner-payment-task-page',
    templateUrl: './partner-payment-task.page.html'
})
export class PartnerPaymentTaskPage implements OnDestroy, OnChanges {

    @ViewChild('taskPanel', {read: ViewContainerRef}) taskPanel!: ViewContainerRef;
    @Input() partnerPaymentTask!: PartnerPaymentTaskSummary | null;
    componentRef!: ComponentRef<any>;

    constructor(private viewContainerRef: ViewContainerRef,
                public store: Store<PartnerPaymentState>) {
    }

    ngOnChanges(changes: { [propName: string]: SimpleChange }) {
        const change = changes['partnerPaymentTask'] as SimpleChange;
        if (change && change.firstChange) {
            console.log(this.partnerPaymentTask);
            if (this.partnerPaymentTask && this.partnerPaymentTask?.flowState !== null) {
                if (this.componentRef) {
                    this.componentRef.destroy();
                }
            }
        } else {
            console.log(this.partnerPaymentTask?.flowState)
            if (this.partnerPaymentTask?.flowState === FlowState.DRAFTED) {
                console.log(this.partnerPaymentTask);
                this.componentRef = this.viewContainerRef.createComponent(PartnerPaymentDraftPage);
            }
            if (this.partnerPaymentTask?.flowState === FlowState.REGISTERED) {
                console.log(this.partnerPaymentTask);
                this.componentRef = this.viewContainerRef.createComponent(PartnerPaymentDraftPage);
            }
            if (this.partnerPaymentTask?.flowState === FlowState.CHECKED) {
                console.log(this.partnerPaymentTask);
                this.componentRef = this.viewContainerRef.createComponent(PartnerPaymentDraftPage);
            }
            this.componentRef.instance.partnerPaymentTask = this.partnerPaymentTask;
            // if(!this.partnerPaymentTask?.document){
            this.store.dispatch(loadPartnerPaymentAction(this.partnerPaymentTask.document));
            // }
        }
    }

    ngOnDestroy() {
        this.store.dispatch(resetPartnerPaymentAction());
        if (this.componentRef) {
            this.componentRef.destroy();
        }
    }
}
