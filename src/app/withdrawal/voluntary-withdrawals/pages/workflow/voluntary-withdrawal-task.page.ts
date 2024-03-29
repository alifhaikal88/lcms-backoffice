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
             if (this.voluntaryWithdrawalTask?.flowState === FlowState.DRAFTED) {
                 console.log(this.voluntaryWithdrawalTask);
                this.componentRef = this.viewContainerRef.createComponent(VoluntaryWithdrawalDraftPage);
            }
             if (this.voluntaryWithdrawalTask?.flowState === FlowState.REGISTERED) {
                 console.log(this.voluntaryWithdrawalTask);
                this.componentRef = this.viewContainerRef.createComponent(VoluntaryWithdrawalDraftPage);
            }
             if (this.voluntaryWithdrawalTask?.flowState === FlowState.CHECKED) {
                 console.log(this.voluntaryWithdrawalTask);
                this.componentRef = this.viewContainerRef.createComponent(VoluntaryWithdrawalDraftPage);
            }
            this.componentRef.instance.voluntaryWithdrawalTask = this.voluntaryWithdrawalTask;
            // if(!this.voluntaryWithdrawalTask?.document){
                this.store.dispatch(loadVoluntaryWithdrawalAction(this.voluntaryWithdrawalTask.document));
            // }
        }
    }

    ngOnDestroy() {
        this.store.dispatch(resetVoluntaryWithdrawalAction());
        if (this.componentRef) {
            this.componentRef.destroy();
        }
    }
}
