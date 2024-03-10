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
import {HajjWithdrawalNewPage} from '@app/withdrawal/hajj-withdrawals/pages/workflow/hajj-withdrawal-new.page';
import {HajjWithdrawalDraftPage} from '@app/withdrawal/hajj-withdrawals/pages/workflow/hajj-withdrawal-draft.page';
import {Store} from '@ngrx/store';
import {HajjWithdrawalTaskSummary} from '@app/shared/models/hajj-withdrawal.model';
import {HajjWithdrawalState} from '@app/withdrawal/hajj-withdrawals/store/hajj-withdrawal.state';
import {
    loadHajjWithdrawalAction,
    resetHajjWithdrawalAction
} from '@app/withdrawal/hajj-withdrawals/store/hajj-withdrawal.action';

@Component({
    selector: 'lcms-hajj-withdrawal-workflow-page',
    templateUrl: './hajj-withdrawal-workflow.page.html'
})
export class HajjWithdrawalWorkflowPage implements OnDestroy, OnChanges {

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
                // if (flowState === FlowState.QUERIED) {
                //     flowState = this.HajjWithdrawalTask.document.queryFlowState;
                // }

                if (this.hajjWithdrawalTask?.flowState === FlowState.DRAFTED) {
                    this.componentRef = this.viewContainerRef.createComponent(HajjWithdrawalDraftPage);
                }
                // this.componentRef.changeDetectorRef.detectChanges();
                // this.componentRef.instance.HajjWithdrawalTask = this.HajjWithdrawalTask;
                // this.store.dispatch(loadHajjWithdrawalAction(this.HajjWithdrawalTask.document));
            }
        } else {
            if (this.hajjWithdrawalTask?.flowState === FlowState.NEW) {
                this.componentRef = this.viewContainerRef.createComponent(HajjWithdrawalNewPage);
            } else if (this.hajjWithdrawalTask?.flowState === FlowState.DRAFTED) {
                this.componentRef = this.viewContainerRef.createComponent(HajjWithdrawalDraftPage);
            }
            this.componentRef.instance.hajjWithdrawalTask = this.hajjWithdrawalTask;
            if(this.hajjWithdrawalTask?.document){
                this.store.dispatch(loadHajjWithdrawalAction(this.hajjWithdrawalTask.document));
            }
        }

    }

    ngOnDestroy() {
        this.store.dispatch(resetHajjWithdrawalAction());
        if (this.componentRef) {
            this.componentRef.destroy();
        }
    }
}
