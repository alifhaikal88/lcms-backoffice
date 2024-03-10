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
import {
    ReferralDraftPage
} from '@app/payment/referrals/pages/workflow/referral-draft.page';
import {Store} from '@ngrx/store';
import {ReferralTaskSummary} from '@app/shared/models/referral.model';
import {ReferralState} from '@app/payment/referrals/store/referral.state';
import {
    loadReferralAction,
    resetReferralAction
} from '@app/payment/referrals/store/referral.action';
import {
    ReferralRegisterPage
} from "@app/payment/referrals/pages/workflow/referral-register.page";
import {
    ReferralCheckPage
} from "@app/payment/referrals/pages/workflow/referral-check.page";

@Component({
    selector: 'lcms-referral-task-page',
    templateUrl: './referral-task.page.html'
})
export class ReferralTaskPage implements OnDestroy, OnChanges {

    @ViewChild('taskPanel', {read: ViewContainerRef}) taskPanel!: ViewContainerRef;
    @Input() referralTask!: ReferralTaskSummary | null;
    componentRef!: ComponentRef<any>;

    constructor(private viewContainerRef: ViewContainerRef,
                public store: Store<ReferralState>) {
    }

    ngOnChanges(changes: { [propName: string]: SimpleChange }) {
        const change = changes['referralTask'] as SimpleChange;
        if (change && change.firstChange) {
            console.log(this.referralTask);
            if (this.referralTask && this.referralTask?.flowState !== null) {
                if (this.componentRef) {
                    this.componentRef.destroy();
                }
            }
        } else {
            console.log(this.referralTask?.flowState)
            if (this.referralTask?.flowState === FlowState.DRAFTED) {
                console.log(this.referralTask);
                this.componentRef = this.viewContainerRef.createComponent(ReferralDraftPage);
            }
            if (this.referralTask?.flowState === FlowState.REGISTERED) {
                console.log(this.referralTask);
                this.componentRef = this.viewContainerRef.createComponent(ReferralRegisterPage);
            }
            if (this.referralTask?.flowState === FlowState.CHECKED) {
                console.log(this.referralTask);
                this.componentRef = this.viewContainerRef.createComponent(ReferralCheckPage);
            }
            this.componentRef.instance.referralTask = this.referralTask;
            // if(!this.referralTask?.document){
            this.store.dispatch(loadReferralAction(this.referralTask.document));
            // }
        }
    }

    ngOnDestroy() {
        this.store.dispatch(resetReferralAction());
        if (this.componentRef) {
            this.componentRef.destroy();
        }
    }
}
