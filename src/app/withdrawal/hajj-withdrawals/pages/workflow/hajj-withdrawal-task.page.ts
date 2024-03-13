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
import {
    HajjWithdrawalDraftPage
} from "@app/withdrawal/hajj-withdrawals/pages/workflow/hajj-withdrawal-draft.page";
import {
    loadHajjWithdrawalAction,
    resetHajjWithdrawalAction
} from "@app/withdrawal/hajj-withdrawals/store/hajj-withdrawal.action";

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
             if (this.hajjWithdrawalTask?.flowState === FlowState.DRAFTED) {
                 console.log(this.hajjWithdrawalTask);
                this.componentRef = this.viewContainerRef.createComponent(HajjWithdrawalDraftPage);
            }
             if (this.hajjWithdrawalTask?.flowState === FlowState.REGISTERED) {
                 console.log(this.hajjWithdrawalTask);
                this.componentRef = this.viewContainerRef.createComponent(HajjWithdrawalDraftPage);
            }
             if (this.hajjWithdrawalTask?.flowState === FlowState.CHECKED) {
                 console.log(this.hajjWithdrawalTask);
                this.componentRef = this.viewContainerRef.createComponent(HajjWithdrawalDraftPage);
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
