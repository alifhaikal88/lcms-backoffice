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
    ContributorAccountRolloverDraftPage
} from '@app/accounting/contributor-account-rollovers/pages/workflow/contributor-account-rollover-draft.page';
import {Store} from '@ngrx/store';
import {ContributorAccountRolloverTaskSummary} from '@app/shared/models/contributor-account-rollover.model';
import {
    ContributorAccountRolloverState
} from '@app/accounting/contributor-account-rollovers/store/contributor-account-rollover.state';
import {
    loadContributorAccountRolloverAction,
    resetContributorAccountRolloverAction
} from '@app/accounting/contributor-account-rollovers/store/contributor-account-rollover.action';
import {
    ContributorAccountRolloverRegisterPage
} from "@app/accounting/contributor-account-rollovers/pages/workflow/contributor-account-rollover-register.page";
import {
    ContributorAccountRolloverCheckPage
} from "@app/accounting/contributor-account-rollovers/pages/workflow/contributor-account-rollover-check.page";

@Component({
    selector: 'lcms-contributor-account-rollover-task-page',
    templateUrl: './contributor-account-rollover-task.page.html'
})
export class ContributorAccountRolloverTaskPage implements OnDestroy, OnChanges {

    @ViewChild('taskPanel', {read: ViewContainerRef}) taskPanel!: ViewContainerRef;
    @Input() contributorAccountRolloverTask!: ContributorAccountRolloverTaskSummary | null;
    componentRef!: ComponentRef<any>;

    constructor(private viewContainerRef: ViewContainerRef,
                public store: Store<ContributorAccountRolloverState>) {
    }

    ngOnChanges(changes: { [propName: string]: SimpleChange }) {
        const change = changes['contributorAccountRolloverTask'] as SimpleChange;
        if (change && change.firstChange) {
            if (this.contributorAccountRolloverTask && this.contributorAccountRolloverTask?.flowState !== null) {
                if (this.componentRef) {
                    this.componentRef.destroy();
                }
            }
        } else {
            if (this.componentRef) {
                this.componentRef.destroy();
            }
            if (this.contributorAccountRolloverTask?.flowState === FlowState.DRAFTED) {
                this.componentRef = this.viewContainerRef.createComponent(ContributorAccountRolloverDraftPage);
            }
            if (this.contributorAccountRolloverTask?.flowState === FlowState.REGISTERED) {
                this.componentRef = this.viewContainerRef.createComponent(ContributorAccountRolloverRegisterPage);
            }
            if (this.contributorAccountRolloverTask?.flowState === FlowState.CHECKED) {
                this.componentRef = this.viewContainerRef.createComponent(ContributorAccountRolloverCheckPage);
            }
            this.componentRef.instance.contributorAccountRolloverTask = this.contributorAccountRolloverTask;
            // if(!this.contributorAccountRolloverTask?.document){
            this.store.dispatch(loadContributorAccountRolloverAction(this.contributorAccountRolloverTask.document));
            // }
        }
    }

    ngOnDestroy() {
        this.store.dispatch(resetContributorAccountRolloverAction());
        if (this.componentRef) {
            this.componentRef.destroy();
        }
    }
}
