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
             if (this.educationWithdrawalTask?.flowState === FlowState.DRAFTED) {
                 console.log(this.educationWithdrawalTask);
                this.componentRef = this.viewContainerRef.createComponent(EducationWithdrawalDraftPage);
            }
             if (this.educationWithdrawalTask?.flowState === FlowState.REGISTERED) {
                 console.log(this.educationWithdrawalTask);
                this.componentRef = this.viewContainerRef.createComponent(EducationWithdrawalDraftPage);
            }
             if (this.educationWithdrawalTask?.flowState === FlowState.CHECKED) {
                 console.log(this.educationWithdrawalTask);
                this.componentRef = this.viewContainerRef.createComponent(EducationWithdrawalDraftPage);
            }
            this.componentRef.instance.educationWithdrawalTask = this.educationWithdrawalTask;
            // if(!this.educationWithdrawalTask?.document){
                this.store.dispatch(loadEducationWithdrawalAction(this.educationWithdrawalTask.document));
            // }
        }
    }

    ngOnDestroy() {
        this.store.dispatch(resetEducationWithdrawalAction());
        if (this.componentRef) {
            this.componentRef.destroy();
        }
    }
}
