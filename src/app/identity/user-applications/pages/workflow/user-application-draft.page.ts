import {AfterViewInit, Component, OnInit} from '@angular/core';
import {UserApplicationPage} from '@app/identity/user-applications/pages/workflow/user-application.page';
import {
    completeUserApplicationTaskAction,
    removeUserApplicationTaskAction
} from '@app/identity/user-applications/store/user-application.action';
import {TaskRemover} from '@app/shared/models/task-remover.model';
import {ContextMenu} from 'primeng/contextmenu';
import {select} from '@ngrx/store';
import {
    selectUserApplication,
} from '@app/identity/user-applications/store/user-application.selector';
import {untilDestroyed} from '@ngneat/until-destroy';

@Component({
    selector: 'lcms-user-application-draft-page',
    templateUrl: './user-application-draft.page.html',
})
export class UserApplicationDraftPage extends UserApplicationPage implements OnInit, AfterViewInit {
    override ngOnInit() {
        this.userApplication$ = this.store.pipe(select(selectUserApplication));
        //this.userApplicationEntries$ = this.store.pipe(select(selectUserApplicationEntries));

        this.userApplication$.pipe(untilDestroyed(this)).subscribe(withdrawal => {
            console.log(this.userApplication);
            this.userApplication = withdrawal;
            if (this.userApplication && this.userApplication.referenceNo) {
                // this.UserApplication.startDate = toDate(this.UserApplication.startDate);
                // this.UserApplication.endDate = toDate(this.UserApplication.endDate);
                // this.mainForm.patchValue({
                //     ...this.UserApplication
                // });
                // this.mainForm.markAsPristine();
                // this.mainForm.markAsUntouched();

                //this.store.dispatch(findUserApplicationEntriesAction(this.userApplication));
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
                this.store.dispatch(completeUserApplicationTaskAction({taskId: this.userApplicationTask.taskId}));
            }
        });
    }

    removeTask(val: TaskRemover) {
        this.confirmationService.confirm({
            message: 'Are sure you want to perform this action?',
            header: 'Confirm',
            icon: 'pi pi-exclamation-triangle',
            accept: () => {
                this.store.dispatch(removeUserApplicationTaskAction({taskId: this.userApplicationTask.taskId, body: val}));
            }
        });
    }

}
