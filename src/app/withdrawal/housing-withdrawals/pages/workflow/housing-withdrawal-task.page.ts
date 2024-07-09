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
import {
    HousingWithdrawalPreparePage
} from "@app/withdrawal/housing-withdrawals/pages/workflow/housing-withdrawal-prepare.page";
import {
    HousingWithdrawalRequestPage
} from "@app/withdrawal/housing-withdrawals/pages/workflow/housing-withdrawal-request.page";
import {
    HousingWithdrawalRegisterPage
} from "@app/withdrawal/housing-withdrawals/pages/workflow/housing-withdrawal-register.page";
import {
    HousingWithdrawalVerifyPage
} from "@app/withdrawal/housing-withdrawals/pages/workflow/housing-withdrawal-verify.page";
import {
    HousingWithdrawalCheckPage
} from "@app/withdrawal/housing-withdrawals/pages/workflow/housing-withdrawal-check.page";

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
            switch (this.housingWithdrawalTask?.flowState) {
                case FlowState.NEW:
                    break;
                case FlowState.DRAFTED:
                    this.componentRef = this.viewContainerRef.createComponent(HousingWithdrawalDraftPage);
                    break;
                case FlowState.PREPARED:
                    this.componentRef = this.viewContainerRef.createComponent(HousingWithdrawalPreparePage);
                    break;
                case FlowState.REQUESTED:
                    this.componentRef = this.viewContainerRef.createComponent(HousingWithdrawalRequestPage);
                    break;
                case FlowState.REGISTERED:
                    this.componentRef = this.viewContainerRef.createComponent(HousingWithdrawalRegisterPage);
                    break;
                case FlowState.VERIFIED:
                    this.componentRef = this.viewContainerRef.createComponent(HousingWithdrawalVerifyPage);
                    break;
                case FlowState.CHECKED:
                    this.componentRef = this.viewContainerRef.createComponent(HousingWithdrawalCheckPage);
                    break;
                // case FlowState.APPROVED:
                //     this.componentRef = this.viewContainerRef.createComponent(HousingWithdrawalApprovePage);
                //     break;
                case FlowState.CANCELLED:
                    break;
                case FlowState.REJECTED:
                    break;
                case FlowState.REMOVED:
                    break;
                case FlowState.COMPLETED:
                    break;
                case FlowState.QUERIED:
                    break;
            }
            this.componentRef.instance.hajjWithdrawalTask = this.housingWithdrawalTask;
            // if(!this.hajjWithdrawalTask?.document){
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
