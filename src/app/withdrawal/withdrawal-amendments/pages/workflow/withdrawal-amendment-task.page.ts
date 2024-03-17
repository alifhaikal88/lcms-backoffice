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
    WithdrawalAmendmentDraftPage
} from '@app/withdrawal/withdrawal-amendments/pages/workflow/withdrawal-amendment-draft.page';
import {Store} from '@ngrx/store';
import {WithdrawalAmendmentTaskSummary} from '@app/shared/models/withdrawal-amendment.model';
import {WithdrawalAmendmentState} from '@app/withdrawal/withdrawal-amendments/store/withdrawal-amendment.state';
import {
    loadWithdrawalAmendmentAction,
    resetWithdrawalAmendmentAction
} from '@app/withdrawal/withdrawal-amendments/store/withdrawal-amendment.action';
import {
    WithdrawalAmendmentRegisterPage
} from "@app/withdrawal/withdrawal-amendments/pages/workflow/withdrawal-amendment-register.page";
import {
    WithdrawalAmendmentCheckPage
} from "@app/withdrawal/withdrawal-amendments/pages/workflow/withdrawal-amendment-check.page";

@Component({
    selector: 'lcms-withdrawal-amendment-task-page',
    templateUrl: './withdrawal-amendment-task.page.html'
})
export class WithdrawalAmendmentTaskPage implements OnDestroy, OnChanges {

    @ViewChild('taskPanel', {read: ViewContainerRef}) taskPanel!: ViewContainerRef;
    @Input() withdrawalAmendmentTask!: WithdrawalAmendmentTaskSummary | null;
    componentRef!: ComponentRef<any>;

    constructor(private viewContainerRef: ViewContainerRef,
                public store: Store<WithdrawalAmendmentState>) {
    }

    ngOnChanges(changes: { [propName: string]: SimpleChange }) {
        const change = changes['withdrawalAmendmentTask'] as SimpleChange;
        if (change && change.firstChange) {
            console.log(this.withdrawalAmendmentTask);
            if (this.withdrawalAmendmentTask && this.withdrawalAmendmentTask?.flowState !== null) {
                if (this.componentRef) {
                    this.componentRef.destroy();
                }
            }
        } else {
            console.log(this.withdrawalAmendmentTask?.flowState)
            if (this.withdrawalAmendmentTask?.flowState === FlowState.DRAFTED) {
                console.log(this.withdrawalAmendmentTask);
                this.componentRef = this.viewContainerRef.createComponent(WithdrawalAmendmentDraftPage);
            }
            if (this.withdrawalAmendmentTask?.flowState === FlowState.REGISTERED) {
                console.log(this.withdrawalAmendmentTask);
                this.componentRef = this.viewContainerRef.createComponent(WithdrawalAmendmentRegisterPage);
            }
            if (this.withdrawalAmendmentTask?.flowState === FlowState.CHECKED) {
                console.log(this.withdrawalAmendmentTask);
                this.componentRef = this.viewContainerRef.createComponent(WithdrawalAmendmentCheckPage);
            }
            this.componentRef.instance.withdrawalAmendmentTask = this.withdrawalAmendmentTask;
            // if(!this.withdrawalAmendmentTask?.document){
            this.store.dispatch(loadWithdrawalAmendmentAction(this.withdrawalAmendmentTask.document));
            // }
        }
    }

    ngOnDestroy() {
        this.store.dispatch(resetWithdrawalAmendmentAction());
        if (this.componentRef) {
            this.componentRef.destroy();
        }
    }
}
