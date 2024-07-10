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
    ContributorAccountJournalDraftPage
} from '@app/accounting/contributor-account-journals/pages/workflow/contributor-account-journal-draft.page';
import {Store} from '@ngrx/store';
import {ContributorAccountJournalTaskSummary} from '@app/shared/models/contributor-account-journal.model';
import {
    ContributorAccountJournalState
} from '@app/accounting/contributor-account-journals/store/contributor-account-journal.state';
import {
    loadContributorAccountJournalAction,
    resetContributorAccountJournalAction
} from '@app/accounting/contributor-account-journals/store/contributor-account-journal.action';
import {
    ContributorAccountJournalRegisterPage
} from "@app/accounting/contributor-account-journals/pages/workflow/contributor-account-journal-register.page";
import {
    ContributorAccountJournalCheckPage
} from "@app/accounting/contributor-account-journals/pages/workflow/contributor-account-journal-check.page";

@Component({
    selector: 'lcms-contributor-account-journal-task-page',
    templateUrl: './contributor-account-journal-task.page.html'
})
export class ContributorAccountJournalTaskPage implements OnDestroy, OnChanges {

    @ViewChild('taskPanel', {read: ViewContainerRef}) taskPanel!: ViewContainerRef;
    @Input() contributorAccountJournalTask!: ContributorAccountJournalTaskSummary | null;
    componentRef!: ComponentRef<any>;

    constructor(private viewContainerRef: ViewContainerRef,
                public store: Store<ContributorAccountJournalState>) {
    }

    ngOnChanges(changes: { [propName: string]: SimpleChange }) {
        const change = changes['contributorAccountJournalTask'] as SimpleChange;
        if (change && change.firstChange) {
            if (this.contributorAccountJournalTask && this.contributorAccountJournalTask?.flowState !== null) {
                if (this.componentRef) {
                    this.componentRef.destroy();
                }
            }
        } else {
            if (this.componentRef) {
                this.componentRef.destroy();
            }
            if (this.contributorAccountJournalTask?.flowState === FlowState.DRAFTED) {
                this.componentRef = this.viewContainerRef.createComponent(ContributorAccountJournalDraftPage);
            }
            if (this.contributorAccountJournalTask?.flowState === FlowState.REGISTERED) {
                this.componentRef = this.viewContainerRef.createComponent(ContributorAccountJournalRegisterPage);
            }
            if (this.contributorAccountJournalTask?.flowState === FlowState.CHECKED) {
                this.componentRef = this.viewContainerRef.createComponent(ContributorAccountJournalCheckPage);
            }
            this.componentRef.instance.contributorAccountJournalTask = this.contributorAccountJournalTask;
            // if(!this.contributorAccountJournalTask?.document){
            this.store.dispatch(loadContributorAccountJournalAction(this.contributorAccountJournalTask.document));
            // }
        }
    }

    ngOnDestroy() {
        this.store.dispatch(resetContributorAccountJournalAction());
        if (this.componentRef) {
            this.componentRef.destroy();
        }
    }
}
