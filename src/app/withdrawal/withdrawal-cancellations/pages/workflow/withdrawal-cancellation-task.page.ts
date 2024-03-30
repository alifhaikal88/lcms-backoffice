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
import {
    WithdrawalCancellationDraftPage
} from '@app/withdrawal/withdrawal-cancellations/pages/workflow/withdrawal-cancellation-draft.page';
import {Store} from '@ngrx/store';
import {WithdrawalCancellationTaskSummary} from '@app/shared/models/withdrawal-cancellation.model';
import {
    WithdrawalCancellationState
} from '@app/withdrawal/withdrawal-cancellations/store/withdrawal-cancellation.state';
import {
    loadWithdrawalCancellationAction,
    resetWithdrawalCancellationAction
} from '@app/withdrawal/withdrawal-cancellations/store/withdrawal-cancellation.action';
import {
    WithdrawalCancellationRegisterPage
} from "@app/withdrawal/withdrawal-cancellations/pages/workflow/withdrawal-cancellation-register.page";
import {
    WithdrawalCancellationCheckPage
} from "@app/withdrawal/withdrawal-cancellations/pages/workflow/withdrawal-cancellation-check.page";

@Component({
    selector: 'lcms-withdrawal-cancellation-task-page',
    templateUrl: './withdrawal-cancellation-task.page.html'
})
export class WithdrawalCancellationTaskPage implements OnDestroy, OnChanges {

    @ViewChild('taskPanel', {read: ViewContainerRef}) taskPanel!: ViewContainerRef;
    @Input() withdrawalCancellationTask!: WithdrawalCancellationTaskSummary | null;
    componentRef!: ComponentRef<any>;

    constructor(private viewContainerRef: ViewContainerRef,
                public store: Store<WithdrawalCancellationState>) {
    }

    ngOnChanges(changes: { [propName: string]: SimpleChange }) {
        const change = changes['withdrawalCancellationTask'] as SimpleChange;
        if (change && change.firstChange) {
            console.log(this.withdrawalCancellationTask);
            if (this.withdrawalCancellationTask && this.withdrawalCancellationTask?.flowState !== null) {
                if (this.componentRef) {
                    this.componentRef.destroy();
                }
            }
        } else {
            console.log(this.withdrawalCancellationTask?.flowState)
            if (this.withdrawalCancellationTask?.flowState === FlowState.DRAFTED) {
                console.log(this.withdrawalCancellationTask);
                this.componentRef = this.viewContainerRef.createComponent(WithdrawalCancellationDraftPage);
            }
            if (this.withdrawalCancellationTask?.flowState === FlowState.REGISTERED) {
                console.log(this.withdrawalCancellationTask);
                this.componentRef = this.viewContainerRef.createComponent(WithdrawalCancellationRegisterPage);
            }
            if (this.withdrawalCancellationTask?.flowState === FlowState.CHECKED) {
                console.log(this.withdrawalCancellationTask);
                this.componentRef = this.viewContainerRef.createComponent(WithdrawalCancellationCheckPage);
            }
            this.componentRef.instance.withdrawalCancellationTask = this.withdrawalCancellationTask;
            // if(!this.withdrawalCancellationTask?.document){
            this.store.dispatch(loadWithdrawalCancellationAction(this.withdrawalCancellationTask.document));
            // }
        }
    }

    ngOnDestroy() {
        this.store.dispatch(resetWithdrawalCancellationAction());
        if (this.componentRef) {
            this.componentRef.destroy();
        }
    }
}
