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
import {EducationWithdrawalTaskSummary} from '@app/shared/models/education-withdrawal.model';
import {EducationWithdrawalState} from "@app/withdrawal/education-withdrawals/store/education-withdrawal.state";
import {
    EducationWithdrawalDraftPage
} from "@app/withdrawal/education-withdrawals/pages/workflow/education-withdrawal-draft.page";
import {
    loadEducationWithdrawalAction,
    resetEducationWithdrawalAction
} from "@app/withdrawal/education-withdrawals/store/education-withdrawal.action";
import {
    EducationWithdrawalPreparePage
} from "@app/withdrawal/education-withdrawals/pages/workflow/education-withdrawal-prepare.page";
import {
    EducationWithdrawalRequestPage
} from "@app/withdrawal/education-withdrawals/pages/workflow/education-withdrawal-request.page";
import {
    EducationWithdrawalRegisterPage
} from "@app/withdrawal/education-withdrawals/pages/workflow/education-withdrawal-register.page";
import {
    EducationWithdrawalVerifyPage
} from "@app/withdrawal/education-withdrawals/pages/workflow/education-withdrawal-verify.page";
import {
    EducationWithdrawalCheckPage
} from "@app/withdrawal/education-withdrawals/pages/workflow/education-withdrawal-check.page";

@Component({
    selector: 'lcms-education-withdrawal-task-page',
    templateUrl: './education-withdrawal-task.page.html'
})
export class EducationWithdrawalTaskPage implements OnDestroy, OnChanges {

    @ViewChild('taskPanel', {read: ViewContainerRef}) taskPanel!: ViewContainerRef;
    @Input() educationWithdrawalTask!: EducationWithdrawalTaskSummary | null;
    componentRef!: ComponentRef<any>;

    constructor(private viewContainerRef: ViewContainerRef,
                public store: Store<EducationWithdrawalState>) {
    }

    ngOnChanges(changes: { [propName: string]: SimpleChange }) {
        const change = changes['educationWithdrawalTask'] as SimpleChange;
        if (change && change.firstChange) {
            console.log(this.educationWithdrawalTask);
            if (this.educationWithdrawalTask && this.educationWithdrawalTask?.flowState !== null) {
                if (this.componentRef) {
                    this.componentRef.destroy();
                }
            }
        } else {
            console.log(this.educationWithdrawalTask?.flowState)
            switch (this.educationWithdrawalTask?.flowState) {
                case FlowState.NEW:
                    break;
                case FlowState.DRAFTED:
                    this.componentRef = this.viewContainerRef.createComponent(EducationWithdrawalDraftPage);
                    break;
                case FlowState.PREPARED:
                    this.componentRef = this.viewContainerRef.createComponent(EducationWithdrawalPreparePage);
                    break;
                case FlowState.REQUESTED:
                    this.componentRef = this.viewContainerRef.createComponent(EducationWithdrawalRequestPage);
                    break;
                case FlowState.REGISTERED:
                    this.componentRef = this.viewContainerRef.createComponent(EducationWithdrawalRegisterPage);
                    break;
                case FlowState.VERIFIED:
                    this.componentRef = this.viewContainerRef.createComponent(EducationWithdrawalVerifyPage);
                    break;
                case FlowState.CHECKED:
                    this.componentRef = this.viewContainerRef.createComponent(EducationWithdrawalCheckPage);
                    break;
                case FlowState.APPROVED:
                    break;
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
            this.componentRef.instance.educationWithdrawalTask = this.educationWithdrawalTask;
            this.store.dispatch(loadEducationWithdrawalAction(this.educationWithdrawalTask.document));
        }
    }

    ngOnDestroy() {
        this.store.dispatch(resetEducationWithdrawalAction());
        if (this.componentRef) {
            this.componentRef.destroy();
        }
    }
}
