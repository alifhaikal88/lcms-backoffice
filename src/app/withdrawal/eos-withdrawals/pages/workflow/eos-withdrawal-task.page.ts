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
import {EosWithdrawalTaskSummary} from '@app/shared/models/eos-withdrawal.model';
import {EosWithdrawalState} from "@app/withdrawal/eos-withdrawals/store/eos-withdrawal.state";
import {
    EosWithdrawalDraftPage
} from "@app/withdrawal/eos-withdrawals/pages/workflow/eos-withdrawal-draft.page";
import {
    loadEosWithdrawalAction,
    resetEosWithdrawalAction
} from "@app/withdrawal/eos-withdrawals/store/eos-withdrawal.action";

@Component({
    selector: 'lcms-eos-withdrawal-task-page',
    templateUrl: './eos-withdrawal-task.page.html'
})
export class EosWithdrawalTaskPage implements OnDestroy, OnChanges {

    @ViewChild('taskPanel', {read: ViewContainerRef}) taskPanel!: ViewContainerRef;
    @Input() eosWithdrawalTask!: EosWithdrawalTaskSummary | null;
    componentRef!: ComponentRef<any>;

    constructor(private viewContainerRef: ViewContainerRef,
                public store: Store<EosWithdrawalState>) {
    }

    ngOnChanges(changes: { [propName: string]: SimpleChange }) {
        const change = changes['eosWithdrawalTask'] as SimpleChange;
        if (change && change.firstChange) {
            console.log(this.eosWithdrawalTask);
            if (this.eosWithdrawalTask && this.eosWithdrawalTask?.flowState !== null) {
                if (this.componentRef) {
                    this.componentRef.destroy();
                }
            }
        } else {
            console.log(this.eosWithdrawalTask?.flowState)
             if (this.eosWithdrawalTask?.flowState === FlowState.DRAFTED) {
                 console.log(this.eosWithdrawalTask);
                this.componentRef = this.viewContainerRef.createComponent(EosWithdrawalDraftPage);
            }
             if (this.eosWithdrawalTask?.flowState === FlowState.REGISTERED) {
                 console.log(this.eosWithdrawalTask);
                this.componentRef = this.viewContainerRef.createComponent(EosWithdrawalDraftPage);
            }
             if (this.eosWithdrawalTask?.flowState === FlowState.CHECKED) {
                 console.log(this.eosWithdrawalTask);
                this.componentRef = this.viewContainerRef.createComponent(EosWithdrawalDraftPage);
            }
            this.componentRef.instance.eosWithdrawalTask = this.eosWithdrawalTask;
            // if(!this.eosWithdrawalTask?.document){
                this.store.dispatch(loadEosWithdrawalAction(this.eosWithdrawalTask.document));
            // }
        }
    }

    ngOnDestroy() {
        this.store.dispatch(resetEosWithdrawalAction());
        if (this.componentRef) {
            this.componentRef.destroy();
        }
    }
}
