import {AfterViewInit, Component, OnInit} from '@angular/core';
import {WithdrawalAmendmentPage} from '@app/withdrawal/withdrawal-amendments/pages/workflow/withdrawal-amendment.page';
import {
    completeWithdrawalAmendmentTaskAction,
    removeWithdrawalAmendmentTaskAction
} from '@app/withdrawal/withdrawal-amendments/store/withdrawal-amendment.action';
import {TaskRemover} from '@app/shared/models/task-remover.model';
import {ContextMenu} from 'primeng/contextmenu';
import {select} from '@ngrx/store';
import {
    selectWithdrawalAmendment,
} from '@app/withdrawal/withdrawal-amendments/store/withdrawal-amendment.selector';
import {UntilDestroy, untilDestroyed} from '@ngneat/until-destroy';

@UntilDestroy()
@Component({
    selector: 'lcms-withdrawal-amendment-register-page',
    templateUrl: './withdrawal-amendment-register.page.html',
})
export class WithdrawalAmendmentRegisterPage extends WithdrawalAmendmentPage implements OnInit, AfterViewInit {

    override ngOnInit() {
        this.withdrawalAmendment$ = this.store.pipe(select(selectWithdrawalAmendment));
        this.withdrawalAmendment$.pipe(untilDestroyed(this)).subscribe(journal => {
            console.log(this.withdrawalAmendment);
            this.withdrawalAmendment = journal;
            if (this.withdrawalAmendment && this.withdrawalAmendment.referenceNo) {
                this.initializeActionMenu();
                this.initializePrintMenu();
            }
        });

        this.states = [
            {status: 'DRAFT', current: false},
            {status: 'REGISTER', current: false},
            {status: 'APPROVE', current: true}
        ];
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
                this.store.dispatch(completeWithdrawalAmendmentTaskAction({taskId: this.withdrawalAmendmentTask.taskId}));
            }
        });
    }

    removeTask(val: TaskRemover) {
        this.confirmationService.confirm({
            message: 'Are sure you want to perform this action?',
            header: 'Confirm',
            icon: 'pi pi-exclamation-triangle',
            accept: () => {
                this.store.dispatch(removeWithdrawalAmendmentTaskAction({taskId: this.withdrawalAmendmentTask.taskId, body: val}));
            }
        });
    }

}
