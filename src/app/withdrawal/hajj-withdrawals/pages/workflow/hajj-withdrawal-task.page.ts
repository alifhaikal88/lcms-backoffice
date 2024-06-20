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
import {HajjWithdrawalTaskSummary} from '@app/shared/models/hajj-withdrawal.model';
import {HajjWithdrawalState} from "@app/withdrawal/hajj-withdrawals/store/hajj-withdrawal.state";
import {HajjWithdrawalDraftPage} from "@app/withdrawal/hajj-withdrawals/pages/workflow/hajj-withdrawal-draft.page";
import {
    loadHajjWithdrawalAction,
    resetHajjWithdrawalAction
} from "@app/withdrawal/hajj-withdrawals/store/hajj-withdrawal.action";
import {HajjWithdrawalRequestPage} from "@app/withdrawal/hajj-withdrawals/pages/workflow/hajj-withdrawal-request.page";
import {
    HajjWithdrawalRegisterPage
} from "@app/withdrawal/hajj-withdrawals/pages/workflow/hajj-withdrawal-register.page";
import {HajjWithdrawalVerifyPage} from "@app/withdrawal/hajj-withdrawals/pages/workflow/hajj-withdrawal-verify.page";
import {HajjWithdrawalCheckPage} from "@app/withdrawal/hajj-withdrawals/pages/workflow/hajj-withdrawal-check.page";
import {HajjWithdrawalApprovePage} from "@app/withdrawal/hajj-withdrawals/pages/workflow/hajj-withdrawal-approve.page";
import {HajjWithdrawalPreparePage} from "@app/withdrawal/hajj-withdrawals/pages/workflow/hajj-withdrawal-prepare.page";

@Component({
    selector: 'lcms-hajj-withdrawal-task-page',
    templateUrl: './hajj-withdrawal-task.page.html'
})
export class HajjWithdrawalTaskPage implements OnDestroy, OnChanges {

    @ViewChild('taskPanel', {read: ViewContainerRef}) taskPanel!: ViewContainerRef;
    @Input() hajjWithdrawalTask!: HajjWithdrawalTaskSummary | null;
    componentRef!: ComponentRef<any>;

    constructor(private viewContainerRef: ViewContainerRef,
                public store: Store<HajjWithdrawalState>) {
    }

    ngOnChanges(changes: { [propName: string]: SimpleChange }) {
        const change = changes['hajjWithdrawalTask'] as SimpleChange;
        if (change && change.firstChange) {
            console.log(this.hajjWithdrawalTask);
            if (this.hajjWithdrawalTask && this.hajjWithdrawalTask?.flowState !== null) {
                if (this.componentRef) {
                    this.componentRef.destroy();
                }
            }
        } else {
            console.log(this.hajjWithdrawalTask?.flowState)
            switch (this.hajjWithdrawalTask?.flowState) {
                case FlowState.NEW:
                    break;
                case FlowState.DRAFTED:
                    this.componentRef = this.viewContainerRef.createComponent(HajjWithdrawalDraftPage);
                    break;
                case FlowState.PREPARED:
                    this.componentRef = this.viewContainerRef.createComponent(HajjWithdrawalPreparePage);
                    break;
                case FlowState.REQUESTED:
                    this.componentRef = this.viewContainerRef.createComponent(HajjWithdrawalRequestPage);
                    break;
                case FlowState.REGISTERED:
                    this.componentRef = this.viewContainerRef.createComponent(HajjWithdrawalRegisterPage);
                    break;
                case FlowState.VERIFIED:
                    this.componentRef = this.viewContainerRef.createComponent(HajjWithdrawalVerifyPage);
                    break;
                case FlowState.CHECKED:
                    this.componentRef = this.viewContainerRef.createComponent(HajjWithdrawalCheckPage);
                    break;
                case FlowState.APPROVED:
                    this.componentRef = this.viewContainerRef.createComponent(HajjWithdrawalApprovePage);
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
            this.componentRef.instance.hajjWithdrawalTask = this.hajjWithdrawalTask;
            // if(!this.hajjWithdrawalTask?.document){
                this.store.dispatch(loadHajjWithdrawalAction(this.hajjWithdrawalTask.document));
            // }
        }
    }

    ngOnDestroy() {
        this.store.dispatch(resetHajjWithdrawalAction());
        if (this.componentRef) {
            this.componentRef.destroy();
        }
    }
}
