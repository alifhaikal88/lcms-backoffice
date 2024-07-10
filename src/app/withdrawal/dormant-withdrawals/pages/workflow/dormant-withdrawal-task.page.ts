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
import {DormantWithdrawalTaskSummary} from '@app/shared/models/dormant-withdrawal.model';
import {DormantWithdrawalState} from "@app/withdrawal/dormant-withdrawals/store/dormant-withdrawal.state";
import {
    DormantWithdrawalDraftPage
} from "@app/withdrawal/dormant-withdrawals/pages/workflow/dormant-withdrawal-draft.page";
import {
    loadDormantWithdrawalAction,
    resetDormantWithdrawalAction
} from "@app/withdrawal/dormant-withdrawals/store/dormant-withdrawal.action";
import {
    DormantWithdrawalPreparePage
} from "@app/withdrawal/dormant-withdrawals/pages/workflow/dormant-withdrawal-prepare.page";
import {
    DormantWithdrawalRequestPage
} from "@app/withdrawal/dormant-withdrawals/pages/workflow/dormant-withdrawal-request.page";
import {
    DormantWithdrawalRegisterPage
} from "@app/withdrawal/dormant-withdrawals/pages/workflow/dormant-withdrawal-register.page";
import {
    DormantWithdrawalVerifyPage
} from "@app/withdrawal/dormant-withdrawals/pages/workflow/dormant-withdrawal-verify.page";
import {
    DormantWithdrawalCheckPage
} from "@app/withdrawal/dormant-withdrawals/pages/workflow/dormant-withdrawal-check.page";


@Component({
    selector: 'lcms-dormant-withdrawal-task-page',
    templateUrl: './dormant-withdrawal-task.page.html'
})
export class DormantWithdrawalTaskPage implements OnDestroy, OnChanges {

    @ViewChild('taskPanel', {read: ViewContainerRef}) taskPanel!: ViewContainerRef;
    @Input() dormantWithdrawalTask!: DormantWithdrawalTaskSummary | null;
    componentRef!: ComponentRef<any>;

    constructor(private viewContainerRef: ViewContainerRef,
                public store: Store<DormantWithdrawalState>) {
    }

    ngOnChanges(changes: { [propName: string]: SimpleChange }) {
        const change = changes['dormantWithdrawalTask'] as SimpleChange;
        if (change && change.firstChange) {
            console.log(this.dormantWithdrawalTask);
            if (this.dormantWithdrawalTask && this.dormantWithdrawalTask?.flowState !== null) {
                if (this.componentRef) {
                    this.componentRef.destroy();
                }
            }
        } else {
            console.log(this.dormantWithdrawalTask?.flowState)
            switch (this.dormantWithdrawalTask?.flowState) {
                case FlowState.NEW:
                    break;
                case FlowState.DRAFTED:
                    this.componentRef = this.viewContainerRef.createComponent(DormantWithdrawalDraftPage);
                    break;
                case FlowState.PREPARED:
                    this.componentRef = this.viewContainerRef.createComponent(DormantWithdrawalPreparePage);
                    break;
                case FlowState.REQUESTED:
                    this.componentRef = this.viewContainerRef.createComponent(DormantWithdrawalRequestPage);
                    break;
                case FlowState.REGISTERED:
                    this.componentRef = this.viewContainerRef.createComponent(DormantWithdrawalRegisterPage);
                    break;
                case FlowState.VERIFIED:
                    this.componentRef = this.viewContainerRef.createComponent(DormantWithdrawalVerifyPage);
                    break;
                case FlowState.CHECKED:
                    this.componentRef = this.viewContainerRef.createComponent(DormantWithdrawalCheckPage);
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
            this.componentRef.instance.dormantWithdrawalTask = this.dormantWithdrawalTask;
            this.store.dispatch(loadDormantWithdrawalAction(this.dormantWithdrawalTask.document));
        }
    }

    ngOnDestroy() {
        this.store.dispatch(resetDormantWithdrawalAction());
        if (this.componentRef) {
            this.componentRef.destroy();
        }
    }
}
