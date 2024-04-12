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
import {ContributionChannelProcessorTaskSummary} from '@app/shared/models/contribution-channel-processor.model';
import {
    ContributionChannelProcessorState
} from "@app/deposit/contribution-channel-processors/store/contribution-channel-processor.state";
import {
    ContributionChannelProcessorDraftPage
} from "@app/deposit/contribution-channel-processors/pages/workflow/contribution-channel-processor-draft.page";
import {
    loadContributionChannelProcessorAction,
    resetContributionChannelProcessorAction
} from "@app/deposit/contribution-channel-processors/store/contribution-channel-processor.action";

@Component({
    selector: 'lcms-contribution-channel-processor-task-page',
    templateUrl: './contribution-channel-processor-task.page.html'
})
export class ContributionChannelProcessorTaskPage implements OnDestroy, OnChanges {

    @ViewChild('taskPanel', {read: ViewContainerRef}) taskPanel!: ViewContainerRef;
    @Input() contributionChannelProcessorTask!: ContributionChannelProcessorTaskSummary | null;
    componentRef!: ComponentRef<any>;

    constructor(private viewContainerRef: ViewContainerRef,
                public store: Store<ContributionChannelProcessorState>) {
    }

    ngOnChanges(changes: { [propName: string]: SimpleChange }) {
        const change = changes['contributionChannelProcessorTask'] as SimpleChange;
        if (change && change.firstChange) {
            console.log(this.contributionChannelProcessorTask);
            if (this.contributionChannelProcessorTask && this.contributionChannelProcessorTask?.flowState !== null) {
                if (this.componentRef) {
                    this.componentRef.destroy();
                }
                // if (flowState === FlowState.QUERIED) {
                //     flowState = this.ContributionChannelProcessorTask.document.queryFlowState;
                // }

                if (this.contributionChannelProcessorTask?.flowState === FlowState.DRAFTED) {
                    this.componentRef = this.viewContainerRef.createComponent(ContributionChannelProcessorDraftPage);
                }
                // this.componentRef.changeDetectorRef.detectChanges();
                // this.componentRef.instance.ContributionChannelProcessorTask = this.ContributionChannelProcessorTask;
                // this.store.dispatch(loadContributionChannelProcessorAction(this.ContributionChannelProcessorTask.document));
            }
        } else {
            if (this.componentRef) {
                this.componentRef.destroy();
            }
            console.log(this.contributionChannelProcessorTask?.flowState)
             if (this.contributionChannelProcessorTask?.flowState === FlowState.DRAFTED) {
                 console.log(this.contributionChannelProcessorTask);
                this.componentRef = this.viewContainerRef.createComponent(ContributionChannelProcessorDraftPage);
            }
            this.componentRef.instance.contributionChannelProcessorTask = this.contributionChannelProcessorTask;
            // if(!this.contributionChannelProcessorTask?.document){
                this.store.dispatch(loadContributionChannelProcessorAction(this.contributionChannelProcessorTask.document));
            // }
        }
    }

    ngOnDestroy() {
        this.store.dispatch(resetContributionChannelProcessorAction());
        if (this.componentRef) {
            this.componentRef.destroy();
        }
    }
}
