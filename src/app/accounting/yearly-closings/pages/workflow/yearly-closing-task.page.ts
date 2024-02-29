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
                // if (flowState === FlowState.QUERIED) {
                //     flowState = this.YearlyClosingTask.document.queryFlowState;
                // }

                if (this.yearlyClosingTask?.flowState === FlowState.DRAFTED) {
                    this.componentRef = this.viewContainerRef.createComponent(YearlyClosingDraftPage);
                }
                // this.componentRef.changeDetectorRef.detectChanges();
                // this.componentRef.instance.YearlyClosingTask = this.YearlyClosingTask;
                // this.store.dispatch(loadYearlyClosingAction(this.YearlyClosingTask.document));
            }
        } else {
            console.log(this.yearlyClosingTask?.flowState)
             if (this.yearlyClosingTask?.flowState === FlowState.DRAFTED) {
                 console.log(this.yearlyClosingTask);
                this.componentRef = this.viewContainerRef.createComponent(YearlyClosingDraftPage);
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
