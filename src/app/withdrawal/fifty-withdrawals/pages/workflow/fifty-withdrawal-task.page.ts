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
import {FiftyWithdrawalTaskSummary} from '@app/shared/models/fifty-withdrawal.model';
import {FiftyWithdrawalState} from "@app/withdrawal/fifty-withdrawals/store/fifty-withdrawal.state";
import {FiftyWithdrawalDraftPage} from "@app/withdrawal/fifty-withdrawals/pages/workflow/fifty-withdrawal-draft.page";
import {
    loadFiftyWithdrawalAction,
    resetFiftyWithdrawalAction
} from "@app/withdrawal/fifty-withdrawals/store/fifty-withdrawal.action";
import {
    FiftyWithdrawalPreparePage
} from "@app/withdrawal/fifty-withdrawals/pages/workflow/fifty-withdrawal-prepare.page";
import {
    FiftyWithdrawalRequestPage
} from "@app/withdrawal/fifty-withdrawals/pages/workflow/fifty-withdrawal-request.page";
import {
    FiftyWithdrawalRegisterPage
} from "@app/withdrawal/fifty-withdrawals/pages/workflow/fifty-withdrawal-register.page";
import {FiftyWithdrawalVerifyPage} from "@app/withdrawal/fifty-withdrawals/pages/workflow/fifty-withdrawal-verify.page";
import {FiftyWithdrawalCheckPage} from "@app/withdrawal/fifty-withdrawals/pages/workflow/fifty-withdrawal-check.page";

@Component({
    selector: 'lcms-fifty-withdrawal-task-page',
    templateUrl: './fifty-withdrawal-task.page.html'
})
export class FiftyWithdrawalTaskPage implements OnDestroy, OnChanges {

    @ViewChild('taskPanel', {read: ViewContainerRef}) taskPanel!: ViewContainerRef;
    @Input() fiftyWithdrawalTask!: FiftyWithdrawalTaskSummary | null;
    componentRef!: ComponentRef<any>;

    constructor(private viewContainerRef: ViewContainerRef,
                public store: Store<FiftyWithdrawalState>) {
    }

    ngOnChanges(changes: { [propName: string]: SimpleChange }) {
        const change = changes['fiftyWithdrawalTask'] as SimpleChange;
        if (change && change.firstChange) {
            console.log(this.fiftyWithdrawalTask);
            if (this.fiftyWithdrawalTask && this.fiftyWithdrawalTask?.flowState !== null) {
                if (this.componentRef) {
                    this.componentRef.destroy();
                }
            }
        } else {
            console.log(this.fiftyWithdrawalTask?.flowState)
            switch (this.fiftyWithdrawalTask?.flowState) {
                case FlowState.NEW:
                    break;
                case FlowState.DRAFTED:
                    this.componentRef = this.viewContainerRef.createComponent(FiftyWithdrawalDraftPage);
                    break;
                case FlowState.PREPARED:
                    this.componentRef = this.viewContainerRef.createComponent(FiftyWithdrawalPreparePage);
                    break;
                case FlowState.REQUESTED:
                    this.componentRef = this.viewContainerRef.createComponent(FiftyWithdrawalRequestPage);
                    break;
                case FlowState.REGISTERED:
                    this.componentRef = this.viewContainerRef.createComponent(FiftyWithdrawalRegisterPage);
                    break;
                case FlowState.VERIFIED:
                    this.componentRef = this.viewContainerRef.createComponent(FiftyWithdrawalVerifyPage);
                    break;
                case FlowState.CHECKED:
                    this.componentRef = this.viewContainerRef.createComponent(FiftyWithdrawalCheckPage);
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
            this.componentRef.instance.fiftyWithdrawalTask = this.fiftyWithdrawalTask;
            this.store.dispatch(loadFiftyWithdrawalAction(this.fiftyWithdrawalTask.document));
        }
    }

    ngOnDestroy() {
        this.store.dispatch(resetFiftyWithdrawalAction());
        if (this.componentRef) {
            this.componentRef.destroy();
        }
    }
}
