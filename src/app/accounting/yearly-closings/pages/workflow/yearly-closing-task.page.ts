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
import {YearlyClosingDraftPage} from '@app/accounting/yearly-closings/pages/workflow/yearly-closing-draft.page';
import {Store} from '@ngrx/store';
import {YearlyClosingTaskSummary} from '@app/shared/models/yearly-closing.model';
import {YearlyClosingState} from '@app/accounting/yearly-closings/store/yearly-closing.state';
import {
    loadYearlyClosingAction,
    resetYearlyClosingAction
} from '@app/accounting/yearly-closings/store/yearly-closing.action';
import {YearlyClosingRegisterPage} from "@app/accounting/yearly-closings/pages/workflow/yearly-closing-register.page";
import {YearlyClosingCheckPage} from "@app/accounting/yearly-closings/pages/workflow/yearly-closing-check.page";

@Component({
    selector: 'lcms-yearly-closing-task-page',
    templateUrl: './yearly-closing-task.page.html'
})
export class YearlyClosingTaskPage implements OnDestroy, OnChanges {

    @ViewChild('taskPanel', {read: ViewContainerRef}) taskPanel!: ViewContainerRef;
    @Input() yearlyClosingTask!: YearlyClosingTaskSummary | null;
    componentRef!: ComponentRef<any>;

    constructor(private viewContainerRef: ViewContainerRef,
                public store: Store<YearlyClosingState>) {
    }

    ngOnChanges(changes: { [propName: string]: SimpleChange }) {
        const change = changes['yearlyClosingTask'] as SimpleChange;
        if (change && change.firstChange) {
            console.log(this.yearlyClosingTask);
            if (this.yearlyClosingTask && this.yearlyClosingTask?.flowState !== null) {
                if (this.componentRef) {
                    this.componentRef.destroy();
                }
            }
        } else {
            console.log(this.yearlyClosingTask?.flowState)
            if (this.yearlyClosingTask?.flowState === FlowState.DRAFTED) {
                this.componentRef = this.viewContainerRef.createComponent(YearlyClosingDraftPage);
            }
            if (this.yearlyClosingTask?.flowState === FlowState.REGISTERED) {
                this.componentRef = this.viewContainerRef.createComponent(YearlyClosingRegisterPage);
            }
            if (this.yearlyClosingTask?.flowState === FlowState.CHECKED) {
                this.componentRef = this.viewContainerRef.createComponent(YearlyClosingCheckPage);
            }
            this.componentRef.instance.yearlyClosingTask = this.yearlyClosingTask;
            // if(!this.yearlyClosingTask?.document){
            this.store.dispatch(loadYearlyClosingAction(this.yearlyClosingTask.document));
            // }
        }
    }

    ngOnDestroy() {
        this.store.dispatch(resetYearlyClosingAction());
        if (this.componentRef) {
            this.componentRef.destroy();
        }
    }
}
