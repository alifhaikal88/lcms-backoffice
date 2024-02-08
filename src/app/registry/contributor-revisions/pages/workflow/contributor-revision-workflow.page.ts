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
import {ContributorRevisionNewPage} from '@app/registry/contributor-revisions/pages/workflow/contributor-revision-new.page';
import {ContributorRevisionDraftPage} from '@app/registry/contributor-revisions/pages/workflow/contributor-revision-draft.page';
import {Store} from '@ngrx/store';
import {ContributorRevisionTaskSummary} from '@app/shared/models/contributor-revision.model';
import {ContributorRevisionState} from '@app/registry/contributor-revisions/store/contributor-revision.state';
import {
    resetContributorRevisionAction,
    loadContributorRevisionAction
} from '@app/registry/contributor-revisions/store/contributor-revision.action';

@Component({
    selector: 'lcms-contributor-revision-workflow-page',
    templateUrl: './contributor-revision-workflow.page.html'
})
export class ContributorRevisionWorkflowPage implements OnDestroy, OnChanges {

    @ViewChild('taskPanel', {read: ViewContainerRef}) taskPanel!: ViewContainerRef;
    @Input() contributorRevisionTask!: ContributorRevisionTaskSummary | null;
    componentRef!: ComponentRef<any>;

    constructor(private viewContainerRef: ViewContainerRef,
                public store: Store<ContributorRevisionState>) {
    }

    ngOnChanges(changes: { [propName: string]: SimpleChange }) {
        const change = changes['contributorRevisionTask'] as SimpleChange;
        if (change && change.firstChange) {
            console.log(this.contributorRevisionTask);
            if (this.contributorRevisionTask && this.contributorRevisionTask?.flowState !== null) {
                if (this.componentRef) {
                    this.componentRef.destroy();
                }
                // if (flowState === FlowState.QUERIED) {
                //     flowState = this.ContributorRevisionTask.document.queryFlowState;
                // }

                if (this.contributorRevisionTask?.flowState === FlowState.DRAFTED) {
                    this.componentRef = this.viewContainerRef.createComponent(ContributorRevisionDraftPage);
                }
                // this.componentRef.changeDetectorRef.detectChanges();
                // this.componentRef.instance.ContributorRevisionTask = this.ContributorRevisionTask;
                // this.store.dispatch(loadContributorRevisionAction(this.ContributorRevisionTask.document));
            }
        } else {
            if (this.contributorRevisionTask?.flowState === FlowState.NEW) {
                this.componentRef = this.viewContainerRef.createComponent(ContributorRevisionNewPage);
            } else if (this.contributorRevisionTask?.flowState === FlowState.DRAFTED) {
                this.componentRef = this.viewContainerRef.createComponent(ContributorRevisionDraftPage);
            }
            this.componentRef.instance.contributorRevisionTask = this.contributorRevisionTask;
            if(this.contributorRevisionTask?.document){
                this.store.dispatch(loadContributorRevisionAction(this.contributorRevisionTask.document));
            }
        }

    }

    ngOnDestroy() {
        this.store.dispatch(resetContributorRevisionAction());
        if (this.componentRef) {
            this.componentRef.destroy();
        }
    }
}
