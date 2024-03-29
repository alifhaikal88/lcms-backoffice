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
import {
    DeathWithdrawalDraftPage
} from "@app/withdrawal/death-withdrawals/pages/workflow/death-withdrawal-draft.page";
import {
    loadDeathWithdrawalAction,
    resetDeathWithdrawalAction
} from "@app/withdrawal/death-withdrawals/store/death-withdrawal.action";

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
             if (this.deathWithdrawalTask?.flowState === FlowState.DRAFTED) {
                 console.log(this.deathWithdrawalTask);
                this.componentRef = this.viewContainerRef.createComponent(DeathWithdrawalDraftPage);
            }
             if (this.deathWithdrawalTask?.flowState === FlowState.REGISTERED) {
                 console.log(this.deathWithdrawalTask);
                this.componentRef = this.viewContainerRef.createComponent(DeathWithdrawalDraftPage);
            }
             if (this.deathWithdrawalTask?.flowState === FlowState.CHECKED) {
                 console.log(this.deathWithdrawalTask);
                this.componentRef = this.viewContainerRef.createComponent(DeathWithdrawalDraftPage);
            }
            this.componentRef.instance.deathWithdrawalTask = this.deathWithdrawalTask;
            // if(!this.deathWithdrawalTask?.document){
                this.store.dispatch(loadDeathWithdrawalAction(this.deathWithdrawalTask.document));
            // }
        }
    }

    ngOnDestroy() {
        this.store.dispatch(resetDeathWithdrawalAction());
        if (this.componentRef) {
            this.componentRef.destroy();
        }
    }
}
