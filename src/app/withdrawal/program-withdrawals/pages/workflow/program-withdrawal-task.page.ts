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
import {
    ProgramWithdrawalState
} from "@app/withdrawal/program-withdrawals/store/program-withdrawal.state";
import {
    ProgramWithdrawalDraftPage
} from "@app/withdrawal/program-withdrawals/pages/workflow/program-withdrawal-draft.page";
import {
    loadProgramWithdrawalAction, resetProgramWithdrawalAction
} from "@app/withdrawal/program-withdrawals/store/program-withdrawal.action";
import {
    ProgramWithdrawalRegisterPage
} from "@app/withdrawal/program-withdrawals/pages/workflow/program-withdrawal-register.page";
import {
    ProgramWithdrawalCheckPage
} from "@app/withdrawal/program-withdrawals/pages/workflow/program-withdrawal-check.page";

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
             if (this.programWithdrawalTask?.flowState === FlowState.DRAFTED) {
                 console.log(this.programWithdrawalTask);
                this.componentRef = this.viewContainerRef.createComponent(ProgramWithdrawalDraftPage);
            }
             if (this.programWithdrawalTask?.flowState === FlowState.REGISTERED) {
                 console.log(this.programWithdrawalTask);
                this.componentRef = this.viewContainerRef.createComponent(ProgramWithdrawalRegisterPage);
            }
             if (this.programWithdrawalTask?.flowState === FlowState.CHECKED) {
                 console.log(this.programWithdrawalTask);
                this.componentRef = this.viewContainerRef.createComponent(ProgramWithdrawalCheckPage);
            }
            this.componentRef.instance.programWithdrawalTask = this.programWithdrawalTask;
            // if(!this.programWithdrawalTask?.document){
                this.store.dispatch(loadProgramWithdrawalAction(this.programWithdrawalTask.document));
            // }
        }
    }

    ngOnDestroy() {
        this.store.dispatch(resetProgramWithdrawalAction());
        if (this.componentRef) {
            this.componentRef.destroy();
        }
    }
}
