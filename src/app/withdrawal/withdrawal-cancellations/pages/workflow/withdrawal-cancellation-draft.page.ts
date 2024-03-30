import {AfterViewInit, Component, OnInit} from '@angular/core';
import {
    WithdrawalCancellationPage
} from '@app/withdrawal/withdrawal-cancellations/pages/workflow/withdrawal-cancellation.page';
import {
    completeWithdrawalCancellationTaskAction,
    removeWithdrawalCancellationTaskAction
} from '@app/withdrawal/withdrawal-cancellations/store/withdrawal-cancellation.action';
import {TaskRemover} from '@app/shared/models/task-remover.model';
import {ContextMenu} from 'primeng/contextmenu';
import {select} from '@ngrx/store';
import {
    selectWithdrawalCancellation,
} from '@app/withdrawal/withdrawal-cancellations/store/withdrawal-cancellation.selector';
import {UntilDestroy, untilDestroyed} from '@ngneat/until-destroy';
import {WithdrawalType} from "@app/shared/models/withdrawal-type.enum";

@UntilDestroy()
@Component({
    selector: 'lcms-withdrawal-cancellation-draft-page',
    templateUrl: './withdrawal-cancellation-draft.page.html',
})
export class WithdrawalCancellationDraftPage extends WithdrawalCancellationPage implements OnInit, AfterViewInit {

    override ngOnInit() {
        this.withdrawalCancellation$ = this.store.pipe(select(selectWithdrawalCancellation));
        this.withdrawalCancellation$.pipe(untilDestroyed(this)).subscribe(journal => {
            console.log(this.withdrawalCancellation);
            this.withdrawalCancellation = journal;
            if (this.withdrawalCancellation && this.withdrawalCancellation.referenceNo) {
                this.initializeActionMenu();
                this.initializePrintMenu();
            }
        });

        this.states = [
            {status: 'DRAFT', current: false},
            {status: 'REGISTER', current: true},
            {status: 'APPROVE', current: false}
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
                this.store.dispatch(completeWithdrawalCancellationTaskAction({taskId: this.withdrawalCancellationTask.taskId}));
            }
        });
    }

    removeTask(val: TaskRemover) {
        this.confirmationService.confirm({
            message: 'Are sure you want to perform this action?',
            header: 'Confirm',
            icon: 'pi pi-exclamation-triangle',
            accept: () => {
                this.store.dispatch(removeWithdrawalCancellationTaskAction({taskId: this.withdrawalCancellationTask.taskId, body: val}));
            }
        });
    }

    getLink() {
        var withdrawal = this.withdrawalCancellation.withdrawal;
        switch (withdrawal.withdrawalType) {
            case WithdrawalType.HAJJ:
                return `/withdrawal/hajj-withdrawals/record/${withdrawal.uuid}`
                break;
            case WithdrawalType.EDUCATION:
                return `/withdrawal/education-withdrawals/record/${withdrawal.uuid}`
                break;
            case WithdrawalType.HOUSING:
                return `/withdrawal/housing-withdrawals/record/${withdrawal.uuid}`
                break;
            case WithdrawalType.PROGRAM:
                return `/withdrawal/program-withdrawals/record/${withdrawal.uuid}`
                break;
        }
        return '';
    }
}
