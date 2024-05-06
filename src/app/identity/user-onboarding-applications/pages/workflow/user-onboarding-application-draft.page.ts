import {AfterViewInit, Component, OnInit} from '@angular/core';
import {
    UserOnboardingApplicationPage
} from '@app/identity/user-onboarding-applications/pages/workflow/user-onboarding-application.page';
import {
    completeUserOnboardingApplicationTaskAction,
    removeUserOnboardingApplicationTaskAction
} from '@app/identity/user-onboarding-applications/store/user-onboarding-application.action';
import {TaskRemover} from '@app/shared/models/task-remover.model';
import {ContextMenu} from 'primeng/contextmenu';
import {select} from '@ngrx/store';
import {
    selectUserOnboardingApplication,
} from '@app/identity/user-onboarding-applications/store/user-onboarding-application.selector';
import {untilDestroyed} from '@ngneat/until-destroy';

@Component({
    selector: 'lcms-user-onboarding-application-draft-page',
    templateUrl: './user-onboarding-application-draft.page.html',
})
export class UserOnboardingApplicationDraftPage extends UserOnboardingApplicationPage implements OnInit, AfterViewInit {
    override ngOnInit() {
        this.userOnboardingApplication$ = this.store.pipe(select(selectUserOnboardingApplication));
        //this.userOnboardingApplicationEntries$ = this.store.pipe(select(selectUserOnboardingApplicationEntries));

        this.userOnboardingApplication$.pipe(untilDestroyed(this)).subscribe(withdrawal => {
            console.log(this.userOnboardingApplication);
            this.userOnboardingApplication = withdrawal;
            if (this.userOnboardingApplication && this.userOnboardingApplication.referenceNo) {
                // this.UserOnboardingApplication.startDate = toDate(this.UserOnboardingApplication.startDate);
                // this.UserOnboardingApplication.endDate = toDate(this.UserOnboardingApplication.endDate);
                // this.mainForm.patchValue({
                //     ...this.UserOnboardingApplication
                // });
                // this.mainForm.markAsPristine();
                // this.mainForm.markAsUntouched();

                //this.store.dispatch(findUserOnboardingApplicationEntriesAction(this.userOnboardingApplication));
                this.initializeActionMenu();
                this.initializePrintMenu();

            }
        });
    }

    override ngAfterViewInit() {
    }

    initializePrintMenu() {
        this.printMenuItems = [
            {
                id: 'print',
                label: 'Print',
                command: (e) => this.downloadOrder()
            },
        ];
    }

    initializeActionMenu() {
        this.actionMenuItems = [
            {
                id: 'removeTask',
                label: 'Remove Task',
                command: (e) => this.removeTask({removeComment: 'Removed'})
            },
            {
                id: 'edit',
                label: 'Edit',
                command: (e) => this.showEditorDialog()
            },
        ];
    }

    setupActionMenu() {
    }


    onShowMenu(event: MouseEvent, contextMenu: ContextMenu): void {
        event.stopPropagation();
        event.preventDefault();
        if (contextMenu?.model?.length !== 0) {
            contextMenu?.show(event);
        }
    }

    downloadOrder() {
    }

    completeTask() {
        this.confirmationService.confirm({
            message: 'Are sure you want to perform this action?',
            header: 'Confirm',
            icon: 'pi pi-exclamation-triangle',
            accept: () => {
                this.store.dispatch(completeUserOnboardingApplicationTaskAction({taskId: this.userOnboardingApplicationTask.taskId}));
            }
        });
    }

    removeTask(val: TaskRemover) {
        this.confirmationService.confirm({
            message: 'Are sure you want to perform this action?',
            header: 'Confirm',
            icon: 'pi pi-exclamation-triangle',
            accept: () => {
                this.store.dispatch(removeUserOnboardingApplicationTaskAction({taskId: this.userOnboardingApplicationTask.taskId, body: val}));
            }
        });
    }

}
