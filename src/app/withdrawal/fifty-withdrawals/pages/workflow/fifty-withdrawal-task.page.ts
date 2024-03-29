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
import {FiftyWithdrawalTaskSummary} from '@app/shared/models/fifty-withdrawal.model';
import {FiftyWithdrawalState} from "@app/withdrawal/fifty-withdrawals/store/fifty-withdrawal.state";
import {
    FiftyWithdrawalDraftPage
} from "@app/withdrawal/fifty-withdrawals/pages/workflow/fifty-withdrawal-draft.page";
import {
    loadFiftyWithdrawalAction,
    resetFiftyWithdrawalAction
} from "@app/withdrawal/fifty-withdrawals/store/fifty-withdrawal.action";

@Component({
    selector: 'lcms-fifty-withdrawal-task-page',
    templateUrl: './fifty-withdrawal-task.page.html'
})
export class FiftyWithdrawalTaskPage implements OnDestroy, OnChanges {

    @ViewChild('taskPanel', {read: ViewContainerRef}) taskPanel!: ViewContainerRef;
    @Input() fiftyWithdrawalTask!: FiftyWithdrawalTaskSummary | null;
    componentRef!: ComponentRef<any>;

    constructor(private viewContainerRef: ViewContainerRef,
                public store: Store<FiftyWithdrawalState>) {
    }

    ngOnChanges(changes: { [propName: string]: SimpleChange }) {
        const change = changes['fiftyWithdrawalTask'] as SimpleChange;
        if (change && change.firstChange) {
            console.log(this.fiftyWithdrawalTask);
            if (this.fiftyWithdrawalTask && this.fiftyWithdrawalTask?.flowState !== null) {
                if (this.componentRef) {
                    this.componentRef.destroy();
                }
            }
        } else {
            console.log(this.fiftyWithdrawalTask?.flowState)
             if (this.fiftyWithdrawalTask?.flowState === FlowState.DRAFTED) {
                 console.log(this.fiftyWithdrawalTask);
                this.componentRef = this.viewContainerRef.createComponent(FiftyWithdrawalDraftPage);
            }
             if (this.fiftyWithdrawalTask?.flowState === FlowState.REGISTERED) {
                 console.log(this.fiftyWithdrawalTask);
                this.componentRef = this.viewContainerRef.createComponent(FiftyWithdrawalDraftPage);
            }
             if (this.fiftyWithdrawalTask?.flowState === FlowState.CHECKED) {
                 console.log(this.fiftyWithdrawalTask);
                this.componentRef = this.viewContainerRef.createComponent(FiftyWithdrawalDraftPage);
            }
            this.componentRef.instance.fiftyWithdrawalTask = this.fiftyWithdrawalTask;
            // if(!this.fiftyWithdrawalTask?.document){
                this.store.dispatch(loadFiftyWithdrawalAction(this.fiftyWithdrawalTask.document));
            // }
        }
    }

    ngOnDestroy() {
        this.store.dispatch(resetFiftyWithdrawalAction());
        if (this.componentRef) {
            this.componentRef.destroy();
        }
    }
}
