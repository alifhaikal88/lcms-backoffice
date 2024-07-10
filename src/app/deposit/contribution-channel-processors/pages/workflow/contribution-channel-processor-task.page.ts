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
import {ContributionChannelProcessorTaskSummary} from "@app/shared/models/contribution-channel-processor.model";
import {
    ContributionChannelProcessorState
} from "@app/deposit/contribution-channel-processors/store/contribution-channel-processor.state";
import {
    ContributionChannelProcessorDraftPage
} from "@app/deposit/contribution-channel-processors/pages/workflow/contribution-channel-processor-draft.page";
import {
    ContributionChannelProcessorCheckPage
} from "@app/deposit/contribution-channel-processors/pages/workflow/contribution-channel-processor-check.page";
import {
    ContributionChannelProcessorRegisterPage
} from "@app/deposit/contribution-channel-processors/pages/workflow/contribution-channel-processor-register.page";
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
            }
        } else {
            console.log(this.contributionChannelProcessorTask?.flowState)
            switch (this.contributionChannelProcessorTask?.flowState) {
                case FlowState.NEW:
                    break;
                case FlowState.DRAFTED:
                    this.componentRef = this.viewContainerRef.createComponent(ContributionChannelProcessorDraftPage);
                    break;
                case FlowState.REGISTERED:
                    this.componentRef = this.viewContainerRef.createComponent(ContributionChannelProcessorRegisterPage);
                    break;
                case FlowState.VERIFIED:
                    break;
                case FlowState.CHECKED:
                    this.componentRef = this.viewContainerRef.createComponent(ContributionChannelProcessorCheckPage);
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
            this.componentRef.instance.contributionChannelProcessorTask = this.contributionChannelProcessorTask;
            this.store.dispatch(loadContributionChannelProcessorAction(this.contributionChannelProcessorTask.document));
        }
    }

    ngOnDestroy() {
        this.store.dispatch(resetContributionChannelProcessorAction());
        if (this.componentRef) {
            this.componentRef.destroy();
        }
    }
}
