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
import {DeathWithdrawalTaskSummary} from '@app/shared/models/death-withdrawal.model';
import {DeathWithdrawalState} from "@app/withdrawal/death-withdrawals/store/death-withdrawal.state";
import {DeathWithdrawalDraftPage} from "@app/withdrawal/death-withdrawals/pages/workflow/death-withdrawal-draft.page";
import {
    loadDeathWithdrawalAction,
    resetDeathWithdrawalAction
} from "@app/withdrawal/death-withdrawals/store/death-withdrawal.action";
import {
    DeathWithdrawalPreparePage
} from "@app/withdrawal/death-withdrawals/pages/workflow/death-withdrawal-prepare.page";
import {
    DeathWithdrawalRequestPage
} from "@app/withdrawal/death-withdrawals/pages/workflow/death-withdrawal-request.page";
import {
    DeathWithdrawalRegisterPage
} from "@app/withdrawal/death-withdrawals/pages/workflow/death-withdrawal-register.page";
import {DeathWithdrawalVerifyPage} from "@app/withdrawal/death-withdrawals/pages/workflow/death-withdrawal-verify.page";
import {DeathWithdrawalCheckPage} from "@app/withdrawal/death-withdrawals/pages/workflow/death-withdrawal-check.page";

@Component({
    selector: 'lcms-death-withdrawal-task-page',
    templateUrl: './death-withdrawal-task.page.html'
})
export class DeathWithdrawalTaskPage implements OnDestroy, OnChanges {

    @ViewChild('taskPanel', {read: ViewContainerRef}) taskPanel!: ViewContainerRef;
    @Input() deathWithdrawalTask!: DeathWithdrawalTaskSummary | null;
    componentRef!: ComponentRef<any>;

    constructor(private viewContainerRef: ViewContainerRef,
                public store: Store<DeathWithdrawalState>) {
    }

    ngOnChanges(changes: { [propName: string]: SimpleChange }) {
        const change = changes['deathWithdrawalTask'] as SimpleChange;
        if (change && change.firstChange) {
            console.log(this.deathWithdrawalTask);
            if (this.deathWithdrawalTask && this.deathWithdrawalTask?.flowState !== null) {
                if (this.componentRef) {
                    this.componentRef.destroy();
                }
            }
        } else {
            console.log(this.deathWithdrawalTask?.flowState)
            switch (this.deathWithdrawalTask?.flowState) {
                case FlowState.NEW:
                    break;
                case FlowState.DRAFTED:
                    this.componentRef = this.viewContainerRef.createComponent(DeathWithdrawalDraftPage);
                    break;
                case FlowState.PREPARED:
                    this.componentRef = this.viewContainerRef.createComponent(DeathWithdrawalPreparePage);
                    break;
                case FlowState.REQUESTED:
                    this.componentRef = this.viewContainerRef.createComponent(DeathWithdrawalRequestPage);
                    break;
                case FlowState.REGISTERED:
                    this.componentRef = this.viewContainerRef.createComponent(DeathWithdrawalRegisterPage);
                    break;
                case FlowState.VERIFIED:
                    this.componentRef = this.viewContainerRef.createComponent(DeathWithdrawalVerifyPage);
                    break;
                case FlowState.CHECKED:
                    this.componentRef = this.viewContainerRef.createComponent(DeathWithdrawalCheckPage);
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
            this.componentRef.instance.deathWithdrawalTask = this.deathWithdrawalTask;
            this.store.dispatch(loadDeathWithdrawalAction(this.deathWithdrawalTask.document));
        }
    }

    ngOnDestroy() {
        this.store.dispatch(resetDeathWithdrawalAction());
        if (this.componentRef) {
            this.componentRef.destroy();
        }
    }
}
