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
import {UserApplicationNewPage} from '@app/identity/user-applications/pages/workflow/user-application-new.page';
import {UserApplicationDraftPage} from '@app/identity/user-applications/pages/workflow/user-application-draft.page';
import {Store} from '@ngrx/store';
import {UserApplicationTaskSummary} from '@app/shared/models/user-application.model';
import {UserApplicationState} from '@app/identity/user-applications/store/user-application.state';
import {
    resetUserApplicationAction,
    loadUserApplicationAction
} from '@app/identity/user-applications/store/user-application.action';

@Component({
    selector: 'lcms-user-application-workflow-page',
    templateUrl: './user-application-workflow.page.html'
})
export class UserApplicationWorkflowPage implements OnDestroy, OnChanges {

    @ViewChild('taskPanel', {read: ViewContainerRef}) taskPanel!: ViewContainerRef;
    @Input() userApplicationTask!: UserApplicationTaskSummary | null;
    componentRef!: ComponentRef<any>;

    constructor(private viewContainerRef: ViewContainerRef,
                public store: Store<UserApplicationState>) {
    }

    ngOnChanges(changes: { [propName: string]: SimpleChange }) {
        const change = changes['userApplicationTask'] as SimpleChange;
        if (change && change.firstChange) {
            console.log(this.userApplicationTask);
            if (this.userApplicationTask && this.userApplicationTask?.flowState !== null) {
                if (this.componentRef) {
                    this.componentRef.destroy();
                }
                // if (flowState === FlowState.QUERIED) {
                //     flowState = this.UserApplicationTask.document.queryFlowState;
                // }

                if (this.userApplicationTask?.flowState === FlowState.DRAFTED) {
                    this.componentRef = this.viewContainerRef.createComponent(UserApplicationDraftPage);
                }
                // this.componentRef.changeDetectorRef.detectChanges();
                // this.componentRef.instance.UserApplicationTask = this.UserApplicationTask;
                // this.store.dispatch(loadUserApplicationAction(this.UserApplicationTask.document));
            }
        } else {
            if (this.userApplicationTask?.flowState === FlowState.NEW) {
                this.componentRef = this.viewContainerRef.createComponent(UserApplicationNewPage);
            } else if (this.userApplicationTask?.flowState === FlowState.DRAFTED) {
                this.componentRef = this.viewContainerRef.createComponent(UserApplicationDraftPage);
            }
            this.componentRef.instance.userApplicationTask = this.userApplicationTask;
            if(this.userApplicationTask?.document){
                this.store.dispatch(loadUserApplicationAction(this.userApplicationTask.document));
            }
        }

    }

    ngOnDestroy() {
        this.store.dispatch(resetUserApplicationAction());
        if (this.componentRef) {
            this.componentRef.destroy();
        }
    }
}
