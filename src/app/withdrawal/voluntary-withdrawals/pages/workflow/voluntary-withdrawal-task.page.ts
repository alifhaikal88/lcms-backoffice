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
import {VoluntaryWithdrawalTaskSummary} from '@app/shared/models/voluntary-withdrawal.model';
import {VoluntaryWithdrawalState} from "@app/withdrawal/voluntary-withdrawals/store/voluntary-withdrawal.state";
import {
    VoluntaryWithdrawalDraftPage
} from "@app/withdrawal/voluntary-withdrawals/pages/workflow/voluntary-withdrawal-draft.page";
import {
    loadVoluntaryWithdrawalAction,
    resetVoluntaryWithdrawalAction
} from "@app/withdrawal/voluntary-withdrawals/store/voluntary-withdrawal.action";
import {
    VoluntaryWithdrawalPreparePage
} from "@app/withdrawal/voluntary-withdrawals/pages/workflow/voluntary-withdrawal-prepare.page";
import {
    VoluntaryWithdrawalRequestPage
} from "@app/withdrawal/voluntary-withdrawals/pages/workflow/voluntary-withdrawal-request.page";
import {
    VoluntaryWithdrawalRegisterPage
} from "@app/withdrawal/voluntary-withdrawals/pages/workflow/voluntary-withdrawal-register.page";
import {
    VoluntaryWithdrawalVerifyPage
} from "@app/withdrawal/voluntary-withdrawals/pages/workflow/voluntary-withdrawal-verify.page";
import {
    VoluntaryWithdrawalCheckPage
} from "@app/withdrawal/voluntary-withdrawals/pages/workflow/voluntary-withdrawal-check.page";

@Component({
    selector: 'lcms-voluntary-withdrawal-task-page',
    templateUrl: './voluntary-withdrawal-task.page.html'
})
export class VoluntaryWithdrawalTaskPage implements OnDestroy, OnChanges {

    @ViewChild('taskPanel', {read: ViewContainerRef}) taskPanel!: ViewContainerRef;
    @Input() voluntaryWithdrawalTask!: VoluntaryWithdrawalTaskSummary | null;
    componentRef!: ComponentRef<any>;

    constructor(private viewContainerRef: ViewContainerRef,
                public store: Store<VoluntaryWithdrawalState>) {
    }

    ngOnChanges(changes: { [propName: string]: SimpleChange }) {
        const change = changes['voluntaryWithdrawalTask'] as SimpleChange;
        if (change && change.firstChange) {
            console.log(this.voluntaryWithdrawalTask);
            if (this.voluntaryWithdrawalTask && this.voluntaryWithdrawalTask?.flowState !== null) {
                if (this.componentRef) {
                    this.componentRef.destroy();
                }
            }
        } else {
            console.log(this.voluntaryWithdrawalTask?.flowState)
            switch (this.voluntaryWithdrawalTask?.flowState) {
                case FlowState.NEW:
                    break;
                case FlowState.DRAFTED:
                    this.componentRef = this.viewContainerRef.createComponent(VoluntaryWithdrawalDraftPage);
                    break;
                case FlowState.PREPARED:
                    this.componentRef = this.viewContainerRef.createComponent(VoluntaryWithdrawalPreparePage);
                    break;
                case FlowState.REQUESTED:
                    this.componentRef = this.viewContainerRef.createComponent(VoluntaryWithdrawalRequestPage);
                    break;
                case FlowState.REGISTERED:
                    this.componentRef = this.viewContainerRef.createComponent(VoluntaryWithdrawalRegisterPage);
                    break;
                case FlowState.VERIFIED:
                    this.componentRef = this.viewContainerRef.createComponent(VoluntaryWithdrawalVerifyPage);
                    break;
                case FlowState.CHECKED:
                    this.componentRef = this.viewContainerRef.createComponent(VoluntaryWithdrawalCheckPage);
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
            this.componentRef.instance.voluntaryWithdrawalTask = this.voluntaryWithdrawalTask;
            this.store.dispatch(loadVoluntaryWithdrawalAction(this.voluntaryWithdrawalTask.document));
        }
    }

    ngOnDestroy() {
        this.store.dispatch(resetVoluntaryWithdrawalAction());
        if (this.componentRef) {
            this.componentRef.destroy();
        }
    }
}
