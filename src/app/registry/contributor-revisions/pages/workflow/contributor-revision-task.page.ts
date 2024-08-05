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
import {ContributorRevisionTaskSummary} from '@app/shared/models/contributor-revision.model';
import {ContributorRevisionState} from "@app/registry/contributor-revisions/store/contributor-revision.state";
import {ContributorRevisionDraftPage} from "@app/registry/contributor-revisions/pages/workflow/contributor-revision-draft.page";
import {
    loadContributorRevisionAction,
    resetContributorRevisionAction
} from "@app/registry/contributor-revisions/store/contributor-revision.action";
import {
    ContributorRevisionVerifyPage
} from "@app/registry/contributor-revisions/pages/workflow/contributor-revision-verify.page";
import {
    ContributorRevisionRegisterPage
} from "@app/registry/contributor-revisions/pages/workflow/contributor-revision-register.page";

@Component({
    selector: 'lcms-contributor-revision-task-page',
    templateUrl: './contributor-revision-task.page.html'
})
export class ContributorRevisionTaskPage implements OnDestroy, OnChanges {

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
            }
        } else {
            console.log(this.contributorRevisionTask?.flowState)
            switch (this.contributorRevisionTask?.flowState) {
                case FlowState.NEW:
                    break;
                case FlowState.DRAFTED:
                    this.componentRef = this.viewContainerRef.createComponent(ContributorRevisionDraftPage);
                    break;
                case FlowState.PREPARED:
                    break;
                case FlowState.REQUESTED:
                    break;
                case FlowState.REGISTERED:
                    this.componentRef = this.viewContainerRef.createComponent(ContributorRevisionRegisterPage);
                    break;
                case FlowState.VERIFIED:
                    this.componentRef = this.viewContainerRef.createComponent(ContributorRevisionVerifyPage);
                    break;
                case FlowState.CHECKED:
                    this.componentRef = this.viewContainerRef.createComponent(ContributorRevisionDraftPage);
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
            this.componentRef.instance.contributorRevisionTask = this.contributorRevisionTask;
            this.store.dispatch(loadContributorRevisionAction(this.contributorRevisionTask.document));
        }
    }

    ngOnDestroy() {
        this.store.dispatch(resetContributorRevisionAction());
        if (this.componentRef) {
            this.componentRef.destroy();
        }
    }
}
