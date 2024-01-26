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
import {ContributorJournalNewPage} from '@app/registry/contributor-journals/pages/workflow/contributor-journal-new.page';
import {ContributorJournalDraftPage} from '@app/registry/contributor-journals/pages/workflow/contributor-journal-draft.page';
import {Store} from '@ngrx/store';
import {ContributorJournalTaskSummary} from '@app/shared/models/contributor-journal.model';
import {ContributorJournalState} from '@app/registry/contributor-journals/store/contributor-journal.state';
import {
    resetContributorJournalAction,
    loadContributorJournalAction
} from '@app/registry/contributor-journals/store/contributor-journal.action';

@Component({
    selector: 'lcms-contributor-journal-workflow-page',
    templateUrl: './contributor-journal-workflow.page.html'
})
export class ContributorJournalWorkflowPage implements OnDestroy, OnChanges {

    @ViewChild('taskPanel', {read: ViewContainerRef}) taskPanel!: ViewContainerRef;
    @Input() contributorJournalTask!: ContributorJournalTaskSummary | null;
    componentRef!: ComponentRef<any>;

    constructor(private viewContainerRef: ViewContainerRef,
                public store: Store<ContributorJournalState>) {
    }

    ngOnChanges(changes: { [propName: string]: SimpleChange }) {
        const change = changes['contributorJournalTask'] as SimpleChange;
        if (change && change.firstChange) {
            console.log(this.contributorJournalTask);
            if (this.contributorJournalTask && this.contributorJournalTask?.flowState !== null) {
                if (this.componentRef) {
                    this.componentRef.destroy();
                }
                // if (flowState === FlowState.QUERIED) {
                //     flowState = this.ContributorJournalTask.document.queryFlowState;
                // }

                if (this.contributorJournalTask?.flowState === FlowState.DRAFTED) {
                    this.componentRef = this.viewContainerRef.createComponent(ContributorJournalDraftPage);
                }
                // this.componentRef.changeDetectorRef.detectChanges();
                // this.componentRef.instance.ContributorJournalTask = this.ContributorJournalTask;
                // this.store.dispatch(loadContributorJournalAction(this.ContributorJournalTask.document));
            }
        } else {
            if (this.contributorJournalTask?.flowState === FlowState.NEW) {
                this.componentRef = this.viewContainerRef.createComponent(ContributorJournalNewPage);
            } else if (this.contributorJournalTask?.flowState === FlowState.DRAFTED) {
                this.componentRef = this.viewContainerRef.createComponent(ContributorJournalDraftPage);
            }
            this.componentRef.instance.contributorJournalTask = this.contributorJournalTask;
            if(this.contributorJournalTask?.document){
                this.store.dispatch(loadContributorJournalAction(this.contributorJournalTask.document));
            }
        }

    }

    ngOnDestroy() {
        this.store.dispatch(resetContributorJournalAction());
        if (this.componentRef) {
            this.componentRef.destroy();
        }
    }
}
