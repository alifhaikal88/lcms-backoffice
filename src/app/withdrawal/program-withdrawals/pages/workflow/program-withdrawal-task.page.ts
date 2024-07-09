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
import {ProgramWithdrawalTaskSummary} from '@app/shared/models/program-withdrawal.model';
import {ProgramWithdrawalState} from "@app/withdrawal/program-withdrawals/store/program-withdrawal.state";
import {
    ProgramWithdrawalDraftPage
} from "@app/withdrawal/program-withdrawals/pages/workflow/program-withdrawal-draft.page";
import {
    loadProgramWithdrawalAction,
    resetProgramWithdrawalAction
} from "@app/withdrawal/program-withdrawals/store/program-withdrawal.action";
import {
    ProgramWithdrawalPreparePage
} from "@app/withdrawal/program-withdrawals/pages/workflow/program-withdrawal-prepare.page";
import {
    ProgramWithdrawalRequestPage
} from "@app/withdrawal/program-withdrawals/pages/workflow/program-withdrawal-request.page";
import {
    ProgramWithdrawalRegisterPage
} from "@app/withdrawal/program-withdrawals/pages/workflow/program-withdrawal-register.page";
import {
    ProgramWithdrawalCheckPage
} from "@app/withdrawal/program-withdrawals/pages/workflow/program-withdrawal-check.page";
import {
    ProgramWithdrawalVerifyPage
} from "@app/withdrawal/program-withdrawals/pages/workflow/program-withdrawal-verify.page";

@Component({
    selector: 'lcms-program-withdrawal-task-page',
    templateUrl: './program-withdrawal-task.page.html'
})
export class ProgramWithdrawalTaskPage implements OnDestroy, OnChanges {

    @ViewChild('taskPanel', {read: ViewContainerRef}) taskPanel!: ViewContainerRef;
    @Input() programWithdrawalTask!: ProgramWithdrawalTaskSummary | null;
    componentRef!: ComponentRef<any>;

    constructor(private viewContainerRef: ViewContainerRef,
                public store: Store<ProgramWithdrawalState>) {
    }

    ngOnChanges(changes: { [propName: string]: SimpleChange }) {
        const change = changes['programWithdrawalTask'] as SimpleChange;
        if (change && change.firstChange) {
            console.log(this.programWithdrawalTask);
            if (this.programWithdrawalTask && this.programWithdrawalTask?.flowState !== null) {
                if (this.componentRef) {
                    this.componentRef.destroy();
                }
            }
        } else {
            console.log(this.programWithdrawalTask?.flowState)
            switch (this.programWithdrawalTask?.flowState) {
                case FlowState.NEW:
                    break;
                case FlowState.DRAFTED:
                    this.componentRef = this.viewContainerRef.createComponent(ProgramWithdrawalDraftPage);
                    break;
                case FlowState.PREPARED:
                    this.componentRef = this.viewContainerRef.createComponent(ProgramWithdrawalPreparePage);
                    break;
                case FlowState.REQUESTED:
                    this.componentRef = this.viewContainerRef.createComponent(ProgramWithdrawalRequestPage);
                    break;
                case FlowState.REGISTERED:
                    this.componentRef = this.viewContainerRef.createComponent(ProgramWithdrawalRegisterPage);
                    break;
                case FlowState.VERIFIED:
                    this.componentRef = this.viewContainerRef.createComponent(ProgramWithdrawalVerifyPage);
                    break;
                case FlowState.CHECKED:
                    this.componentRef = this.viewContainerRef.createComponent(ProgramWithdrawalCheckPage);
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
            this.componentRef.instance.programWithdrawalTask = this.programWithdrawalTask;
            this.store.dispatch(loadProgramWithdrawalAction(this.programWithdrawalTask.document));
        }
    }

    ngOnDestroy() {
        this.store.dispatch(resetProgramWithdrawalAction());
        if (this.componentRef) {
            this.componentRef.destroy();
        }
    }
}
