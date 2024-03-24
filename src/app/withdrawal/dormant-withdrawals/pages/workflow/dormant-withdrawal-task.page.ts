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
             if (this.dormantWithdrawalTask?.flowState === FlowState.DRAFTED) {
                 console.log(this.dormantWithdrawalTask);
                this.componentRef = this.viewContainerRef.createComponent(DormantWithdrawalDraftPage);
            }
             if (this.dormantWithdrawalTask?.flowState === FlowState.REGISTERED) {
                 console.log(this.dormantWithdrawalTask);
                this.componentRef = this.viewContainerRef.createComponent(DormantWithdrawalDraftPage);
            }
             if (this.dormantWithdrawalTask?.flowState === FlowState.CHECKED) {
                 console.log(this.dormantWithdrawalTask);
                this.componentRef = this.viewContainerRef.createComponent(DormantWithdrawalDraftPage);
            }
            this.componentRef.instance.dormantWithdrawalTask = this.dormantWithdrawalTask;
            // if(!this.dormantWithdrawalTask?.document){
                this.store.dispatch(loadDormantWithdrawalAction(this.dormantWithdrawalTask.document));
            // }
        }
    }

    ngOnDestroy() {
        this.store.dispatch(resetDormantWithdrawalAction());
        if (this.componentRef) {
            this.componentRef.destroy();
        }
    }
}
