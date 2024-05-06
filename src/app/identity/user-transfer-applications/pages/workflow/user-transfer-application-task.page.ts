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
    UserTransferApplicationDraftPage
} from '@app/identity/user-transfer-applications/pages/workflow/user-transfer-application-draft.page';
import {Store} from '@ngrx/store';
import {UserTransferApplicationTaskSummary} from '@app/shared/models/user-transfer-application.model';
import {
    UserTransferApplicationState
} from '@app/identity/user-transfer-applications/store/user-transfer-application.state';
import {
    loadUserTransferApplicationAction,
    resetUserTransferApplicationAction
} from '@app/identity/user-transfer-applications/store/user-transfer-application.action';

@Component({
    selector: 'lcms-user-transfer-application-task-page',
    templateUrl: './user-transfer-application-task.page.html'
})
export class UserTransferApplicationTaskPage implements OnDestroy, OnChanges {

    @ViewChild('taskPanel', {read: ViewContainerRef}) taskPanel!: ViewContainerRef;
    @Input() userTransferApplicationTask!: UserTransferApplicationTaskSummary | null;
    componentRef!: ComponentRef<any>;

    constructor(private viewContainerRef: ViewContainerRef,
                public store: Store<UserTransferApplicationState>) {
    }

    ngOnChanges(changes: { [propName: string]: SimpleChange }) {
        const change = changes['userTransferApplicationTask'] as SimpleChange;
        if (change && change.firstChange) {
            console.log(this.userTransferApplicationTask);
            if (this.userTransferApplicationTask && this.userTransferApplicationTask?.flowState !== null) {
                if (this.componentRef) {
                    this.componentRef.destroy();
                }
                // if (flowState === FlowState.QUERIED) {
                //     flowState = this.UserTransferApplicationTask.document.queryFlowState;
                // }

                if (this.userTransferApplicationTask?.flowState === FlowState.DRAFTED) {
                    this.componentRef = this.viewContainerRef.createComponent(UserTransferApplicationDraftPage);
                }
                // this.componentRef.changeDetectorRef.detectChanges();
                // this.componentRef.instance.UserTransferApplicationTask = this.UserTransferApplicationTask;
                // this.store.dispatch(loadUserTransferApplicationAction(this.UserTransferApplicationTask.document));
            }
        } else {
           if (this.userTransferApplicationTask?.flowState === FlowState.DRAFTED) {
                this.componentRef = this.viewContainerRef.createComponent(UserTransferApplicationDraftPage);
            }
            this.componentRef.instance.userTransferApplicationTask = this.userTransferApplicationTask;
            if(this.userTransferApplicationTask?.document){
                this.store.dispatch(loadUserTransferApplicationAction(this.userTransferApplicationTask.document));
            }
        }

    }

    ngOnDestroy() {
        this.store.dispatch(resetUserTransferApplicationAction());
        if (this.componentRef) {
            this.componentRef.destroy();
        }
    }
}
