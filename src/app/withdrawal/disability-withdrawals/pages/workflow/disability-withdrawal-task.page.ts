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
import {Store} from '@ngrx/store';
import {DisabilityWithdrawalTaskSummary} from '@app/shared/models/disability-withdrawal.model';
import {DisabilityWithdrawalState} from "@app/withdrawal/disability-withdrawals/store/disability-withdrawal.state";
import {
    DisabilityWithdrawalDraftPage
} from "@app/withdrawal/disability-withdrawals/pages/workflow/disability-withdrawal-draft.page";
import {
    loadDisabilityWithdrawalAction,
    resetDisabilityWithdrawalAction
} from "@app/withdrawal/disability-withdrawals/store/disability-withdrawal.action";
import {
    DisabilityWithdrawalPreparePage
} from "@app/withdrawal/disability-withdrawals/pages/workflow/disability-withdrawal-prepare.page";
import {
    DisabilityWithdrawalRequestPage
} from "@app/withdrawal/disability-withdrawals/pages/workflow/disability-withdrawal-request.page";
import {
    DisabilityWithdrawalRegisterPage
} from "@app/withdrawal/disability-withdrawals/pages/workflow/disability-withdrawal-register.page";
import {
    DisabilityWithdrawalVerifyPage
} from "@app/withdrawal/disability-withdrawals/pages/workflow/disability-withdrawal-verify.page";
import {
    DisabilityWithdrawalCheckPage
} from "@app/withdrawal/disability-withdrawals/pages/workflow/disability-withdrawal-check.page";

@Component({
    selector: 'lcms-disability-withdrawal-task-page',
    templateUrl: './disability-withdrawal-task.page.html'
})
export class DisabilityWithdrawalTaskPage implements OnDestroy, OnChanges {

    @ViewChild('taskPanel', {read: ViewContainerRef}) taskPanel!: ViewContainerRef;
    @Input() disabilityWithdrawalTask!: DisabilityWithdrawalTaskSummary | null;
    componentRef!: ComponentRef<any>;

    constructor(private viewContainerRef: ViewContainerRef,
                public store: Store<DisabilityWithdrawalState>) {
    }

    ngOnChanges(changes: { [propName: string]: SimpleChange }) {
        const change = changes['disabilityWithdrawalTask'] as SimpleChange;
        if (change && change.firstChange) {
            console.log(this.disabilityWithdrawalTask);
            if (this.disabilityWithdrawalTask && this.disabilityWithdrawalTask?.flowState !== null) {
                if (this.componentRef) {
                    this.componentRef.destroy();
                }
            }
        } else {
            console.log(this.disabilityWithdrawalTask?.flowState)
            switch (this.disabilityWithdrawalTask?.flowState) {
                case FlowState.NEW:
                    break;
                case FlowState.DRAFTED:
                    this.componentRef = this.viewContainerRef.createComponent(DisabilityWithdrawalDraftPage);
                    break;
                case FlowState.PREPARED:
                    this.componentRef = this.viewContainerRef.createComponent(DisabilityWithdrawalPreparePage);
                    break;
                case FlowState.REQUESTED:
                    this.componentRef = this.viewContainerRef.createComponent(DisabilityWithdrawalRequestPage);
                    break;
                case FlowState.REGISTERED:
                    this.componentRef = this.viewContainerRef.createComponent(DisabilityWithdrawalRegisterPage);
                    break;
                case FlowState.VERIFIED:
                    this.componentRef = this.viewContainerRef.createComponent(DisabilityWithdrawalVerifyPage);
                    break;
                case FlowState.CHECKED:
                    this.componentRef = this.viewContainerRef.createComponent(DisabilityWithdrawalCheckPage);
                    break;
                case FlowState.APPROVED:
                    break;
                case FlowState.CANCELLED:
                    break;
                case FlowState.REJECTED:
                    break;
                case FlowState.REMOVED:
                    break;
                case FlowState.COMPLETED:
                    break;
                case FlowState.QUERIED:
                    break;
            }
            this.componentRef.instance.disabilityWithdrawalTask = this.disabilityWithdrawalTask;
            this.store.dispatch(loadDisabilityWithdrawalAction(this.disabilityWithdrawalTask.document));
        }
    }

    ngOnDestroy() {
        this.store.dispatch(resetDisabilityWithdrawalAction());
        if (this.componentRef) {
            this.componentRef.destroy();
        }
    }
}
