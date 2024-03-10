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
import {
    DividendCalculationDraftPage
} from '@app/dividend/dividend-calculations/pages/workflow/dividend-calculation-draft.page';
import {Store} from '@ngrx/store';
import {DividendCalculationTaskSummary} from '@app/shared/models/dividend-calculation.model';
import {DividendCalculationState} from '@app/dividend/dividend-calculations/store/dividend-calculation.state';
import {
    loadDividendCalculationAction,
    resetDividendCalculationAction
} from '@app/dividend/dividend-calculations/store/dividend-calculation.action';
import {
    DividendCalculationCheckPage
} from "@app/dividend/dividend-calculations/pages/workflow/dividend-calculation-check.page";

@Component({
    selector: 'lcms-dividend-calculation-task-page',
    templateUrl: './dividend-calculation-task.page.html'
})
export class DividendCalculationTaskPage implements OnDestroy, OnChanges {

    @ViewChild('taskPanel', {read: ViewContainerRef}) taskPanel!: ViewContainerRef;
    @Input() dividendCalculationTask!: DividendCalculationTaskSummary | null;
    componentRef!: ComponentRef<any>;

    constructor(private viewContainerRef: ViewContainerRef,
                public store: Store<DividendCalculationState>) {
    }

    ngOnChanges(changes: { [propName: string]: SimpleChange }) {
        const change = changes['dividendCalculationTask'] as SimpleChange;
        if (change && change.firstChange) {
            console.log(this.dividendCalculationTask);
            if (this.dividendCalculationTask && this.dividendCalculationTask?.flowState !== null) {
                if (this.componentRef) {
                    this.componentRef.destroy();
                }
            }
        } else {
            console.log(this.dividendCalculationTask?.flowState)
            if (this.dividendCalculationTask?.flowState === FlowState.DRAFTED) {
                this.componentRef = this.viewContainerRef.createComponent(DividendCalculationDraftPage);
            }
            if (this.dividendCalculationTask?.flowState === FlowState.CHECKED) {
                this.componentRef = this.viewContainerRef.createComponent(DividendCalculationCheckPage);
            }
            this.componentRef.instance.dividendCalculationTask = this.dividendCalculationTask;
            // if(!this.dividendCalculationTask?.document){
            this.store.dispatch(loadDividendCalculationAction(this.dividendCalculationTask.document));
            // }
        }
    }

    ngOnDestroy() {
        this.store.dispatch(resetDividendCalculationAction());
        if (this.componentRef) {
            this.componentRef.destroy();
        }
    }
}
