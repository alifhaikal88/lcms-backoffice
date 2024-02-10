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
import {ContributionRevisionNewPage} from '@app/registry/contribution-revisions/pages/workflow/contribution-revision-new.page';
import {ContributionRevisionDraftPage} from '@app/registry/contribution-revisions/pages/workflow/contribution-revision-draft.page';
import {Store} from '@ngrx/store';
import {ContributionRevisionTaskSummary} from '@app/shared/models/contribution-revision.model';
import {ContributionRevisionState} from '@app/registry/contribution-revisions/store/contribution-revision.state';
import {
    resetContributionRevisionAction,
    loadContributionRevisionAction
} from '@app/registry/contribution-revisions/store/contribution-revision.action';

@Component({
    selector: 'lcms-contribution-revision-workflow-page',
    templateUrl: './contribution-revision-workflow.page.html'
})
export class ContributionRevisionWorkflowPage implements OnDestroy, OnChanges {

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
                // if (flowState === FlowState.QUERIED) {
                //     flowState = this.ContributionRevisionTask.document.queryFlowState;
                // }

                if (this.contributionRevisionTask?.flowState === FlowState.DRAFTED) {
                    this.componentRef = this.viewContainerRef.createComponent(ContributionRevisionDraftPage);
                }
                // this.componentRef.changeDetectorRef.detectChanges();
                // this.componentRef.instance.ContributionRevisionTask = this.ContributionRevisionTask;
                // this.store.dispatch(loadContributionRevisionAction(this.ContributionRevisionTask.document));
            }
        } else {
            if (this.contributionRevisionTask?.flowState === FlowState.NEW) {
                this.componentRef = this.viewContainerRef.createComponent(ContributionRevisionNewPage);
            } else if (this.contributionRevisionTask?.flowState === FlowState.DRAFTED) {
                this.componentRef = this.viewContainerRef.createComponent(ContributionRevisionDraftPage);
            }
            this.componentRef.instance.contributionRevisionTask = this.contributionRevisionTask;
            if(this.contributionRevisionTask?.document){
                this.store.dispatch(loadContributionRevisionAction(this.contributionRevisionTask.document));
            }
        }

    }

    ngOnDestroy() {
        this.store.dispatch(resetContributionRevisionAction());
        if (this.componentRef) {
            this.componentRef.destroy();
        }
    }
}
