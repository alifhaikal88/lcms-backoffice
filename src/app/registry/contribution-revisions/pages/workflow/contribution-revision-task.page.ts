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
import {ContributionRevisionTaskSummary} from '@app/shared/models/contribution-revision.model';
import {ContributionRevisionState} from "@app/registry/contribution-revisions/store/contribution-revision.state";
import {ContributionRevisionDraftPage} from "@app/registry/contribution-revisions/pages/workflow/contribution-revision-draft.page";
import {
    loadContributionRevisionAction,
    resetContributionRevisionAction
} from "@app/registry/contribution-revisions/store/contribution-revision.action";

@Component({
    selector: 'lcms-contribution-revision-task-page',
    templateUrl: './contribution-revision-task.page.html'
})
export class ContributionRevisionTaskPage implements OnDestroy, OnChanges {

    @ViewChild('taskPanel', {read: ViewContainerRef}) taskPanel!: ViewContainerRef;
    @Input() contributionRevisionTask!: ContributionRevisionTaskSummary | null;
    componentRef!: ComponentRef<any>;

    constructor(private viewContainerRef: ViewContainerRef,
                public store: Store<ContributionRevisionState>) {
    }

    ngOnChanges(changes: { [propName: string]: SimpleChange }) {
        const change = changes['contributionRevisionTask'] as SimpleChange;
        if (change && change.firstChange) {
            console.log(this.contributionRevisionTask);
            if (this.contributionRevisionTask && this.contributionRevisionTask?.flowState !== null) {
                if (this.componentRef) {
                    this.componentRef.destroy();
                }
            }
        } else {
            console.log(this.contributionRevisionTask?.flowState)
            switch (this.contributionRevisionTask?.flowState) {
                case FlowState.NEW:
                    break;
                case FlowState.DRAFTED:
                    this.componentRef = this.viewContainerRef.createComponent(ContributionRevisionDraftPage);
                    break;
                case FlowState.PREPARED:
                    this.componentRef = this.viewContainerRef.createComponent(ContributionRevisionDraftPage);
                    break;
                case FlowState.REQUESTED:
                    this.componentRef = this.viewContainerRef.createComponent(ContributionRevisionDraftPage);
                    break;
                case FlowState.REGISTERED:
                    this.componentRef = this.viewContainerRef.createComponent(ContributionRevisionDraftPage);
                    break;
                case FlowState.VERIFIED:
                    this.componentRef = this.viewContainerRef.createComponent(ContributionRevisionDraftPage);
                    break;
                case FlowState.CHECKED:
                    this.componentRef = this.viewContainerRef.createComponent(ContributionRevisionDraftPage);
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
            this.componentRef.instance.ContributionRevisionTask = this.contributionRevisionTask;
            this.store.dispatch(loadContributionRevisionAction(this.contributionRevisionTask.document));
        }
    }

    ngOnDestroy() {
        this.store.dispatch(resetContributionRevisionAction());
        if (this.componentRef) {
            this.componentRef.destroy();
        }
    }
}
