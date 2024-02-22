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
import {MonthlyClosingDraftPage} from '@app/accounting/monthly-closings/pages/workflow/monthly-closing-draft.page';
import {Store} from '@ngrx/store';
import {MonthlyClosingTaskSummary} from '@app/shared/models/monthly-closing.model';
import {MonthlyClosingState} from '@app/accounting/monthly-closings/store/monthly-closing.state';
import {
    loadMonthlyClosingAction,
    resetMonthlyClosingAction
} from '@app/accounting/monthly-closings/store/monthly-closing.action';

@Component({
    selector: 'lcms-monthly-closing-task-page',
    templateUrl: './monthly-closing-task.page.html'
})
export class MonthlyClosingTaskPage implements OnDestroy, OnChanges {

    @ViewChild('taskPanel', {read: ViewContainerRef}) taskPanel!: ViewContainerRef;
    @Input() monthlyClosingTask!: MonthlyClosingTaskSummary | null;
    componentRef!: ComponentRef<any>;

    constructor(private viewContainerRef: ViewContainerRef,
                public store: Store<MonthlyClosingState>) {
    }

    ngOnChanges(changes: { [propName: string]: SimpleChange }) {
        const change = changes['monthlyClosingTask'] as SimpleChange;
        if (change && change.firstChange) {
            console.log(this.monthlyClosingTask);
            if (this.monthlyClosingTask && this.monthlyClosingTask?.flowState !== null) {
                if (this.componentRef) {
                    this.componentRef.destroy();
                }
                // if (flowState === FlowState.QUERIED) {
                //     flowState = this.MonthlyClosingTask.document.queryFlowState;
                // }

                if (this.monthlyClosingTask?.flowState === FlowState.DRAFTED) {
                    this.componentRef = this.viewContainerRef.createComponent(MonthlyClosingDraftPage);
                }
                // this.componentRef.changeDetectorRef.detectChanges();
                // this.componentRef.instance.MonthlyClosingTask = this.MonthlyClosingTask;
                // this.store.dispatch(loadMonthlyClosingAction(this.MonthlyClosingTask.document));
            }
        } else {
            console.log(this.monthlyClosingTask?.flowState)
             if (this.monthlyClosingTask?.flowState === FlowState.DRAFTED) {
                 console.log(this.monthlyClosingTask);
                this.componentRef = this.viewContainerRef.createComponent(MonthlyClosingDraftPage);
            }
            this.componentRef.instance.monthlyClosingTask = this.monthlyClosingTask;
            // if(!this.monthlyClosingTask?.document){
                this.store.dispatch(loadMonthlyClosingAction(this.monthlyClosingTask.document));
            // }
        }
    }

    ngOnDestroy() {
        this.store.dispatch(resetMonthlyClosingAction());
        if (this.componentRef) {
            this.componentRef.destroy();
        }
    }
}
