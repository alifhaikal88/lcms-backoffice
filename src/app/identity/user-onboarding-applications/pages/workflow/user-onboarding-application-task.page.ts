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
    UserOnboardingApplicationDraftPage
} from '@app/identity/user-onboarding-applications/pages/workflow/user-onboarding-application-draft.page';
import {Store} from '@ngrx/store';
import {UserOnboardingApplicationTaskSummary} from '@app/shared/models/user-onboarding-application.model';
import {
    UserOnboardingApplicationState
} from '@app/identity/user-onboarding-applications/store/user-onboarding-application.state';
import {
    loadUserOnboardingApplicationAction,
    resetUserOnboardingApplicationAction
} from '@app/identity/user-onboarding-applications/store/user-onboarding-application.action';

@Component({
    selector: 'lcms-user-onboarding-application-task-page',
    templateUrl: './user-onboarding-application-task.page.html'
})
export class UserOnboardingApplicationTaskPage implements OnDestroy, OnChanges {

    @ViewChild('taskPanel', {read: ViewContainerRef}) taskPanel!: ViewContainerRef;
    @Input() userOnboardingApplicationTask!: UserOnboardingApplicationTaskSummary | null;
    componentRef!: ComponentRef<any>;

    constructor(private viewContainerRef: ViewContainerRef,
                public store: Store<UserOnboardingApplicationState>) {
    }

    ngOnChanges(changes: { [propName: string]: SimpleChange }) {
        const change = changes['userOnboardingApplicationTask'] as SimpleChange;
        if (change && change.firstChange) {
            console.log(this.userOnboardingApplicationTask);
            if (this.userOnboardingApplicationTask && this.userOnboardingApplicationTask?.flowState !== null) {
                if (this.componentRef) {
                    this.componentRef.destroy();
                }
                // if (flowState === FlowState.QUERIED) {
                //     flowState = this.UserOnboardingApplicationTask.document.queryFlowState;
                // }

                if (this.userOnboardingApplicationTask?.flowState === FlowState.DRAFTED) {
                    this.componentRef = this.viewContainerRef.createComponent(UserOnboardingApplicationDraftPage);
                }
                // this.componentRef.changeDetectorRef.detectChanges();
                // this.componentRef.instance.UserOnboardingApplicationTask = this.UserOnboardingApplicationTask;
                // this.store.dispatch(loadUserOnboardingApplicationAction(this.UserOnboardingApplicationTask.document));
            }
        } else {
           if (this.userOnboardingApplicationTask?.flowState === FlowState.DRAFTED) {
                this.componentRef = this.viewContainerRef.createComponent(UserOnboardingApplicationDraftPage);
            }
            this.componentRef.instance.userOnboardingApplicationTask = this.userOnboardingApplicationTask;
            if(this.userOnboardingApplicationTask?.document){
                this.store.dispatch(loadUserOnboardingApplicationAction(this.userOnboardingApplicationTask.document));
            }
        }

    }

    ngOnDestroy() {
        this.store.dispatch(resetUserOnboardingApplicationAction());
        if (this.componentRef) {
            this.componentRef.destroy();
        }
    }
}
