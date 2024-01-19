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
import {ContributorJournalOpenPage} from '@app/registry/contributor-journals/pages/workflow/contributor-journal-open.page';
import {ContributorJournalExecutePage} from '@app/registry/contributor-journals/pages/workflow/contributor-journal-execute.page';

@Component({
    selector: 'fm-contributor-journal-workflow-page',
    templateUrl: './contributor-journal-workflow.page.html'
})
export class ContributorJournalWorkflowPage implements OnDestroy, OnChanges {

    @ViewChild('taskPanel', {read: ViewContainerRef})
    taskPanel: ViewContainerRef;
    componentRef: ComponentRef<any>;
    @Input() ContributorJournalTask: ContributorJournalTaskSummary;

    constructor(private viewContainerRef: ViewContainerRef,
                public store: Store<ContributorJournalState>) {
    }

    ngOnChanges(changes: { [propName: string]: SimpleChange }) {
        const change = changes.ContributorJournalTask as SimpleChange;
        if (change && change.firstChange) {
            console.log(this.ContributorJournalTask);
            if (this.ContributorJournalTask && this.ContributorJournalTask.flowState !== null) {
                if (this.componentRef) {
                    this.componentRef.destroy();
                }

                // if (flowState === FlowState.QUERIED) {
                //     flowState = this.ContributorJournalTask.document.queryFlowState;
                // }

                if (this.ContributorJournalTask.flowState === FlowState.DRAFTED) {
                    this.componentRef = this.viewContainerRef.createComponent(ContributorJournalDraftPage);
                } else if (this.ContributorJournalTask.flowState === FlowState.OPENED) {
                    this.componentRef = this.viewContainerRef.createComponent(ContributorJournalOpenPage);
                } else if (this.ContributorJournalTask.flowState === FlowState.EXECUTED) {
                    this.componentRef = this.viewContainerRef.createComponent(ContributorJournalExecutePage);
                    // } else if (flowState === FlowState.REGISTERED) {
                    //     componentFactory = this.cfr.resolveComponentFactory(ContributorJournalRegisterPage);
                    // } else if (flowState === FlowState.CHECKED) {
                    //     componentFactory = this.cfr.resolveComponentFactory(ContributorJournalCheckPage);
                    // } else if (flowState === FlowState.VERIFIED) {
                    //     componentFactory = this.cfr.resolveComponentFactory(ContributorJournalVerifyPage);
                }
                // this.componentRef.changeDetectorRef.detectChanges();
                // this.componentRef.instance.ContributorJournalTask = this.ContributorJournalTask;
                // this.store.dispatch(loadContributorJournalAction(this.ContributorJournalTask.document));
            }
        } else {
            if (this.ContributorJournalTask.flowState === FlowState.NEW) {
                this.componentRef = this.viewContainerRef.createComponent(ContributorJournalNewPage);
            } else if (this.ContributorJournalTask.flowState === FlowState.DRAFTED) {
                this.componentRef = this.viewContainerRef.createComponent(ContributorJournalDraftPage);
            } else if (this.ContributorJournalTask.flowState === FlowState.OPENED) {
                this.componentRef = this.viewContainerRef.createComponent(ContributorJournalOpenPage);
            } else if (this.ContributorJournalTask.flowState === FlowState.EXECUTED) {
                this.componentRef = this.viewContainerRef.createComponent(ContributorJournalExecutePage);

            }
            this.componentRef.instance.ContributorJournalTask = this.ContributorJournalTask;
            this.store.dispatch(loadContributorJournalAction(this.ContributorJournalTask.document));
        }

    }

    ngOnDestroy() {
        this.store.dispatch(resetContributorJournalAction());
        if (this.componentRef) {
            this.componentRef.destroy();
        }
    }
}
