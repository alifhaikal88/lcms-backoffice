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
import {HousingWithdrawalTaskSummary} from '@app/shared/models/housing-withdrawal.model';
import {HousingWithdrawalState} from "@app/withdrawal/housing-withdrawals/store/housing-withdrawal.state";
import {
    HousingWithdrawalDraftPage
} from "@app/withdrawal/housing-withdrawals/pages/workflow/housing-withdrawal-draft.page";
import {
    loadHousingWithdrawalAction,
    resetHousingWithdrawalAction
} from "@app/withdrawal/housing-withdrawals/store/housing-withdrawal.action";

@Component({
    selector: 'lcms-housing-withdrawal-task-page',
    templateUrl: './housing-withdrawal-task.page.html'
})
export class HousingWithdrawalTaskPage implements OnDestroy, OnChanges {

    @ViewChild('taskPanel', {read: ViewContainerRef}) taskPanel!: ViewContainerRef;
    @Input() housingWithdrawalTask!: HousingWithdrawalTaskSummary | null;
    componentRef!: ComponentRef<any>;

    constructor(private viewContainerRef: ViewContainerRef,
                public store: Store<HousingWithdrawalState>) {
    }

    ngOnChanges(changes: { [propName: string]: SimpleChange }) {
        const change = changes['housingWithdrawalTask'] as SimpleChange;
        if (change && change.firstChange) {
            console.log(this.housingWithdrawalTask);
            if (this.housingWithdrawalTask && this.housingWithdrawalTask?.flowState !== null) {
                if (this.componentRef) {
                    this.componentRef.destroy();
                }
            }
        } else {
            console.log(this.housingWithdrawalTask?.flowState)
             if (this.housingWithdrawalTask?.flowState === FlowState.DRAFTED) {
                 console.log(this.housingWithdrawalTask);
                this.componentRef = this.viewContainerRef.createComponent(HousingWithdrawalDraftPage);
            }
             if (this.housingWithdrawalTask?.flowState === FlowState.REGISTERED) {
                 console.log(this.housingWithdrawalTask);
                this.componentRef = this.viewContainerRef.createComponent(HousingWithdrawalDraftPage);
            }
             if (this.housingWithdrawalTask?.flowState === FlowState.CHECKED) {
                 console.log(this.housingWithdrawalTask);
                this.componentRef = this.viewContainerRef.createComponent(HousingWithdrawalDraftPage);
            }
             if (this.housingWithdrawalTask?.flowState === FlowState.VERIFIED) {
                 console.log(this.housingWithdrawalTask);
                this.componentRef = this.viewContainerRef.createComponent(HousingWithdrawalDraftPage);
            }
            this.componentRef.instance.housingWithdrawalTask = this.housingWithdrawalTask;
            // if(!this.housingWithdrawalTask?.document){
                this.store.dispatch(loadHousingWithdrawalAction(this.housingWithdrawalTask.document));
            // }
        }
    }

    ngOnDestroy() {
        this.store.dispatch(resetHousingWithdrawalAction());
        if (this.componentRef) {
            this.componentRef.destroy();
        }
    }
}
