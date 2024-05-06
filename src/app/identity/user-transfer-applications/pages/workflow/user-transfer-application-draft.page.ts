import {AfterViewInit, Component, OnInit} from '@angular/core';
import {
    UserTransferApplicationPage
} from '@app/identity/user-transfer-applications/pages/workflow/user-transfer-application.page';
import {
    completeUserTransferApplicationTaskAction,
    removeUserTransferApplicationTaskAction
} from '@app/identity/user-transfer-applications/store/user-transfer-application.action';
import {TaskRemover} from '@app/shared/models/task-remover.model';
import {ContextMenu} from 'primeng/contextmenu';
import {select} from '@ngrx/store';
import {
    selectUserTransferApplication,
} from '@app/identity/user-transfer-applications/store/user-transfer-application.selector';
import {untilDestroyed} from '@ngneat/until-destroy';

@Component({
    selector: 'lcms-user-transfer-application-draft-page',
    templateUrl: './user-transfer-application-draft.page.html',
})
export class UserTransferApplicationDraftPage extends UserTransferApplicationPage implements OnInit, AfterViewInit {
    override ngOnInit() {
        this.userTransferApplication$ = this.store.pipe(select(selectUserTransferApplication));
        //this.userTransferApplicationEntries$ = this.store.pipe(select(selectUserTransferApplicationEntries));

        this.userTransferApplication$.pipe(untilDestroyed(this)).subscribe(withdrawal => {
            console.log(this.userTransferApplication);
            this.userTransferApplication = withdrawal;
            if (this.userTransferApplication && this.userTransferApplication.referenceNo) {
                // this.UserTransferApplication.startDate = toDate(this.UserTransferApplication.startDate);
                // this.UserTransferApplication.endDate = toDate(this.UserTransferApplication.endDate);
                // this.mainForm.patchValue({
                //     ...this.UserTransferApplication
                // });
                // this.mainForm.markAsPristine();
                // this.mainForm.markAsUntouched();

                //this.store.dispatch(findUserTransferApplicationEntriesAction(this.userTransferApplication));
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
                this.store.dispatch(completeUserTransferApplicationTaskAction({taskId: this.userTransferApplicationTask.taskId}));
            }
        });
    }

    removeTask(val: TaskRemover) {
        this.confirmationService.confirm({
            message: 'Are sure you want to perform this action?',
            header: 'Confirm',
            icon: 'pi pi-exclamation-triangle',
            accept: () => {
                this.store.dispatch(removeUserTransferApplicationTaskAction({taskId: this.userTransferApplicationTask.taskId, body: val}));
            }
        });
    }

}
