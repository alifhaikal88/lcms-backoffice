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
import {DividendSimulationDraftPage} from '@app/dividend/dividend-simulations/pages/workflow/dividend-simulation-draft.page';
import {Store} from '@ngrx/store';
import {DividendSimulationTaskSummary} from '@app/shared/models/dividend-simulation.model';
import {DividendSimulationState} from '@app/dividend/dividend-simulations/store/dividend-simulation.state';
import {
    loadDividendSimulationAction,
    resetDividendSimulationAction
} from '@app/dividend/dividend-simulations/store/dividend-simulation.action';
import {DividendSimulationCheckPage} from "@app/dividend/dividend-simulations/pages/workflow/dividend-simulation-check.page";

@Component({
    selector: 'lcms-dividend-simulation-task-page',
    templateUrl: './dividend-simulation-task.page.html'
})
export class DividendSimulationTaskPage implements OnDestroy, OnChanges {

    @ViewChild('taskPanel', {read: ViewContainerRef}) taskPanel!: ViewContainerRef;
    @Input() dividendSimulationTask!: DividendSimulationTaskSummary | null;
    componentRef!: ComponentRef<any>;

    constructor(private viewContainerRef: ViewContainerRef,
                public store: Store<DividendSimulationState>) {
    }

    ngOnChanges(changes: { [propName: string]: SimpleChange }) {
        const change = changes['dividendSimulationTask'] as SimpleChange;
        if (change && change.firstChange) {
            console.log(this.dividendSimulationTask);
            if (this.dividendSimulationTask && this.dividendSimulationTask?.flowState !== null) {
                if (this.componentRef) {
                    this.componentRef.destroy();
                }
            }
        } else {
            console.log(this.dividendSimulationTask?.flowState)
            if (this.dividendSimulationTask?.flowState === FlowState.DRAFTED) {
                this.componentRef = this.viewContainerRef.createComponent(DividendSimulationDraftPage);
            }
            if (this.dividendSimulationTask?.flowState === FlowState.CHECKED) {
                this.componentRef = this.viewContainerRef.createComponent(DividendSimulationCheckPage);
            }
            this.componentRef.instance.dividendSimulationTask = this.dividendSimulationTask;
            // if(!this.dividendSimulationTask?.document){
            this.store.dispatch(loadDividendSimulationAction(this.dividendSimulationTask.document));
            // }
        }
    }

    ngOnDestroy() {
        this.store.dispatch(resetDividendSimulationAction());
        if (this.componentRef) {
            this.componentRef.destroy();
        }
    }
}
