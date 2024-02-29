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
import {ContributionVerificationTaskSummary} from '@app/shared/models/contribution-verification.model';
import {
    ContributionVerificationState
} from "@app/deposit/contribution-verifications/store/contribution-verification.state";
import {
    ContributionVerificationDraftPage
} from "@app/deposit/contribution-verifications/pages/workflow/contribution-verification-draft.page";
import {
    loadContributionVerificationAction,
    resetContributionVerificationAction
} from "@app/deposit/contribution-verifications/store/contribution-verification.action";

@Component({
    selector: 'lcms-contribution-verification-task-page',
    templateUrl: './contribution-verification-task.page.html'
})
export class ContributionVerificationTaskPage implements OnDestroy, OnChanges {

    @ViewChild('taskPanel', {read: ViewContainerRef}) taskPanel!: ViewContainerRef;
    @Input() contributionVerificationTask!: ContributionVerificationTaskSummary | null;
    componentRef!: ComponentRef<any>;

    constructor(private viewContainerRef: ViewContainerRef,
                public store: Store<ContributionVerificationState>) {
    }

    ngOnChanges(changes: { [propName: string]: SimpleChange }) {
        const change = changes['contributionVerificationTask'] as SimpleChange;
        if (change && change.firstChange) {
            console.log(this.contributionVerificationTask);
            if (this.contributionVerificationTask && this.contributionVerificationTask?.flowState !== null) {
                if (this.componentRef) {
                    this.componentRef.destroy();
                }
                // if (flowState === FlowState.QUERIED) {
                //     flowState = this.ContributionVerificationTask.document.queryFlowState;
                // }

                if (this.contributionVerificationTask?.flowState === FlowState.DRAFTED) {
                    this.componentRef = this.viewContainerRef.createComponent(ContributionVerificationDraftPage);
                }
                // this.componentRef.changeDetectorRef.detectChanges();
                // this.componentRef.instance.ContributionVerificationTask = this.ContributionVerificationTask;
                // this.store.dispatch(loadContributionVerificationAction(this.ContributionVerificationTask.document));
            }
        } else {
            console.log(this.contributionVerificationTask?.flowState)
             if (this.contributionVerificationTask?.flowState === FlowState.DRAFTED) {
                 console.log(this.contributionVerificationTask);
                this.componentRef = this.viewContainerRef.createComponent(ContributionVerificationDraftPage);
            }
            this.componentRef.instance.contributionVerificationTask = this.contributionVerificationTask;
            // if(!this.contributionVerificationTask?.document){
                this.store.dispatch(loadContributionVerificationAction(this.contributionVerificationTask.document));
            // }
        }
    }

    ngOnDestroy() {
        this.store.dispatch(resetContributionVerificationAction());
        if (this.componentRef) {
            this.componentRef.destroy();
        }
    }
}
