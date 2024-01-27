import {AfterViewInit, Component, OnInit} from '@angular/core';
import {HajjWithdrawalPage} from '@app/withdrawal/hajj-withdrawals/pages/workflow/hajj-withdrawal.page';
import {
    completeHajjWithdrawalTaskAction, findHajjWithdrawalEntriesAction,
    removeHajjWithdrawalTaskAction
} from '@app/withdrawal/hajj-withdrawals/store/hajj-withdrawal.action';
import {TaskRemover} from '@app/shared/models/task-remover.model';
import {ContextMenu} from 'primeng/contextmenu';
import {select} from '@ngrx/store';
import {
    selectHajjWithdrawal,
    selectHajjWithdrawalEntries,
} from '@app/withdrawal/hajj-withdrawals/store/hajj-withdrawal.selector';
import {untilDestroyed} from '@ngneat/until-destroy';

@Component({
    selector: 'lcms-hajj-withdrawal-draft-page',
    templateUrl: './hajj-withdrawal-draft.page.html',
})
export class HajjWithdrawalDraftPage extends HajjWithdrawalPage implements OnInit, AfterViewInit {

    override ngOnInit() {
        this.hajjWithdrawal$ = this.store.pipe(select(selectHajjWithdrawal));
        this.hajjWithdrawalEntries$ = this.store.pipe(select(selectHajjWithdrawalEntries));

        this.hajjWithdrawal$.pipe(untilDestroyed(this)).subscribe(withdrawal => {
            console.log(this.hajjWithdrawal);
            this.hajjWithdrawal = withdrawal;
            if (this.hajjWithdrawal && this.hajjWithdrawal.referenceNo) {
                // this.HajjWithdrawal.startDate = toDate(this.HajjWithdrawal.startDate);
                // this.HajjWithdrawal.endDate = toDate(this.HajjWithdrawal.endDate);
                // this.mainForm.patchValue({
                //     ...this.HajjWithdrawal
                // });
                // this.mainForm.markAsPristine();
                // this.mainForm.markAsUntouched();

                this.store.dispatch(findHajjWithdrawalEntriesAction(this.hajjWithdrawal));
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
                this.store.dispatch(completeHajjWithdrawalTaskAction({taskId: this.hajjWithdrawalTask.taskId}));
            }
        });
    }

    removeTask(val: TaskRemover) {
        this.confirmationService.confirm({
            message: 'Are sure you want to perform this action?',
            header: 'Confirm',
            icon: 'pi pi-exclamation-triangle',
            accept: () => {
                this.store.dispatch(removeHajjWithdrawalTaskAction({taskId: this.hajjWithdrawalTask.taskId, body: val}));
            }
        });
    }

}
