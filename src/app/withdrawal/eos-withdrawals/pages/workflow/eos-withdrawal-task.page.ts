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
import {EosWithdrawalTaskSummary} from '@app/shared/models/eos-withdrawal.model';
import {EosWithdrawalState} from "@app/withdrawal/eos-withdrawals/store/eos-withdrawal.state";
import {EosWithdrawalDraftPage} from "@app/withdrawal/eos-withdrawals/pages/workflow/eos-withdrawal-draft.page";
import {
    loadEosWithdrawalAction,
    resetEosWithdrawalAction
} from "@app/withdrawal/eos-withdrawals/store/eos-withdrawal.action";
import {EosWithdrawalPreparePage} from "@app/withdrawal/eos-withdrawals/pages/workflow/eos-withdrawal-prepare.page";
import {EosWithdrawalRequestPage} from "@app/withdrawal/eos-withdrawals/pages/workflow/eos-withdrawal-request.page";
import {EosWithdrawalRegisterPage} from "@app/withdrawal/eos-withdrawals/pages/workflow/eos-withdrawal-register.page";
import {EosWithdrawalVerifyPage} from "@app/withdrawal/eos-withdrawals/pages/workflow/eos-withdrawal-verify.page";
import {EosWithdrawalCheckPage} from "@app/withdrawal/eos-withdrawals/pages/workflow/eos-withdrawal-check.page";

@Component({
    selector: 'lcms-eos-withdrawal-task-page',
    templateUrl: './eos-withdrawal-task.page.html'
})
export class EosWithdrawalTaskPage implements OnDestroy, OnChanges {

    @ViewChild('taskPanel', {read: ViewContainerRef}) taskPanel!: ViewContainerRef;
    @Input() eosWithdrawalTask!: EosWithdrawalTaskSummary | null;
    componentRef!: ComponentRef<any>;

    constructor(private viewContainerRef: ViewContainerRef,
                public store: Store<EosWithdrawalState>) {
    }

    ngOnChanges(changes: { [propName: string]: SimpleChange }) {
        const change = changes['eosWithdrawalTask'] as SimpleChange;
        if (change && change.firstChange) {
            console.log(this.eosWithdrawalTask);
            if (this.eosWithdrawalTask && this.eosWithdrawalTask?.flowState !== null) {
                if (this.componentRef) {
                    this.componentRef.destroy();
                }
            }
        } else {
            console.log(this.eosWithdrawalTask?.flowState)
            switch (this.eosWithdrawalTask?.flowState) {
                case FlowState.NEW:
                    break;
                case FlowState.DRAFTED:
                    this.componentRef = this.viewContainerRef.createComponent(EosWithdrawalDraftPage);
                    break;
                case FlowState.PREPARED:
                    this.componentRef = this.viewContainerRef.createComponent(EosWithdrawalPreparePage);
                    break;
                case FlowState.REQUESTED:
                    this.componentRef = this.viewContainerRef.createComponent(EosWithdrawalRequestPage);
                    break;
                case FlowState.REGISTERED:
                    this.componentRef = this.viewContainerRef.createComponent(EosWithdrawalRegisterPage);
                    break;
                case FlowState.VERIFIED:
                    this.componentRef = this.viewContainerRef.createComponent(EosWithdrawalVerifyPage);
                    break;
                case FlowState.CHECKED:
                    this.componentRef = this.viewContainerRef.createComponent(EosWithdrawalCheckPage);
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
            this.componentRef.instance.eosWithdrawalTask = this.eosWithdrawalTask;
            this.store.dispatch(loadEosWithdrawalAction(this.eosWithdrawalTask.document));
        }
    }

    ngOnDestroy() {
        this.store.dispatch(resetEosWithdrawalAction());
        if (this.componentRef) {
            this.componentRef.destroy();
        }
    }
}
