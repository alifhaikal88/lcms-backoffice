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
import {DisabilityWithdrawalTaskSummary} from '@app/shared/models/disability-withdrawal.model';
import {DisabilityWithdrawalState} from "@app/withdrawal/disability-withdrawals/store/disability-withdrawal.state";
import {
    DisabilityWithdrawalDraftPage
} from "@app/withdrawal/disability-withdrawals/pages/workflow/disability-withdrawal-draft.page";
import {
    loadDisabilityWithdrawalAction,
    resetDisabilityWithdrawalAction
} from "@app/withdrawal/disability-withdrawals/store/disability-withdrawal.action";

@Component({
    selector: 'lcms-disability-withdrawal-task-page',
    templateUrl: './disability-withdrawal-task.page.html'
})
export class DisabilityWithdrawalTaskPage implements OnDestroy, OnChanges {

    @ViewChild('taskPanel', {read: ViewContainerRef}) taskPanel!: ViewContainerRef;
    @Input() disabilityWithdrawalTask!: DisabilityWithdrawalTaskSummary | null;
    componentRef!: ComponentRef<any>;

    constructor(private viewContainerRef: ViewContainerRef,
                public store: Store<DisabilityWithdrawalState>) {
    }

    ngOnChanges(changes: { [propName: string]: SimpleChange }) {
        const change = changes['disabilityWithdrawalTask'] as SimpleChange;
        if (change && change.firstChange) {
            console.log(this.disabilityWithdrawalTask);
            if (this.disabilityWithdrawalTask && this.disabilityWithdrawalTask?.flowState !== null) {
                if (this.componentRef) {
                    this.componentRef.destroy();
                }
            }
        } else {
            console.log(this.disabilityWithdrawalTask?.flowState)
             if (this.disabilityWithdrawalTask?.flowState === FlowState.DRAFTED) {
                 console.log(this.disabilityWithdrawalTask);
                this.componentRef = this.viewContainerRef.createComponent(DisabilityWithdrawalDraftPage);
            }
             if (this.disabilityWithdrawalTask?.flowState === FlowState.REGISTERED) {
                 console.log(this.disabilityWithdrawalTask);
                this.componentRef = this.viewContainerRef.createComponent(DisabilityWithdrawalDraftPage);
            }
             if (this.disabilityWithdrawalTask?.flowState === FlowState.CHECKED) {
                 console.log(this.disabilityWithdrawalTask);
                this.componentRef = this.viewContainerRef.createComponent(DisabilityWithdrawalDraftPage);
            }
            this.componentRef.instance.disabilityWithdrawalTask = this.disabilityWithdrawalTask;
            // if(!this.disabilityWithdrawalTask?.document){
                this.store.dispatch(loadDisabilityWithdrawalAction(this.disabilityWithdrawalTask.document));
            // }
        }
    }

    ngOnDestroy() {
        this.store.dispatch(resetDisabilityWithdrawalAction());
        if (this.componentRef) {
            this.componentRef.destroy();
        }
    }
}
