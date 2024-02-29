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
import {ContributionRejectionTaskSummary} from '@app/shared/models/contribution-rejection.model';
import {
    ContributionRejectionState
} from "@app/deposit/contribution-rejections/store/contribution-rejection.state";
import {
    ContributionRejectionDraftPage
} from "@app/deposit/contribution-rejections/pages/workflow/contribution-rejection-draft.page";
import {
    loadContributionRejectionAction,
    resetContributionRejectionAction
} from "@app/deposit/contribution-rejections/store/contribution-rejection.action";

@Component({
    selector: 'lcms-contribution-rejection-task-page',
    templateUrl: './contribution-rejection-task.page.html'
})
export class ContributionRejectionTaskPage implements OnDestroy, OnChanges {

    @ViewChild('taskPanel', {read: ViewContainerRef}) taskPanel!: ViewContainerRef;
    @Input() contributionRejectionTask!: ContributionRejectionTaskSummary | null;
    componentRef!: ComponentRef<any>;

    constructor(private viewContainerRef: ViewContainerRef,
                public store: Store<ContributionRejectionState>) {
    }

    ngOnChanges(changes: { [propName: string]: SimpleChange }) {
        const change = changes['contributionRejectionTask'] as SimpleChange;
        if (change && change.firstChange) {
            console.log(this.contributionRejectionTask);
            if (this.contributionRejectionTask && this.contributionRejectionTask?.flowState !== null) {
                if (this.componentRef) {
                    this.componentRef.destroy();
                }
                // if (flowState === FlowState.QUERIED) {
                //     flowState = this.ContributionRejectionTask.document.queryFlowState;
                // }

                if (this.contributionRejectionTask?.flowState === FlowState.DRAFTED) {
                    this.componentRef = this.viewContainerRef.createComponent(ContributionRejectionDraftPage);
                }
                // this.componentRef.changeDetectorRef.detectChanges();
                // this.componentRef.instance.ContributionRejectionTask = this.ContributionRejectionTask;
                // this.store.dispatch(loadContributionRejectionAction(this.ContributionRejectionTask.document));
            }
        } else {
            console.log(this.contributionRejectionTask?.flowState)
             if (this.contributionRejectionTask?.flowState === FlowState.DRAFTED) {
                 console.log(this.contributionRejectionTask);
                this.componentRef = this.viewContainerRef.createComponent(ContributionRejectionDraftPage);
            }
            this.componentRef.instance.contributionRejectionTask = this.contributionRejectionTask;
            // if(!this.contributionRejectionTask?.document){
                this.store.dispatch(loadContributionRejectionAction(this.contributionRejectionTask.document));
            // }
        }
    }

    ngOnDestroy() {
        this.store.dispatch(resetContributionRejectionAction());
        if (this.componentRef) {
            this.componentRef.destroy();
        }
    }
}
