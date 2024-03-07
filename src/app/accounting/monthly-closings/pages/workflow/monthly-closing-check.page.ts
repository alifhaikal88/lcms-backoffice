import {AfterViewInit, Component, OnInit} from '@angular/core';
import {MonthlyClosingPage} from '@app/accounting/monthly-closings/pages/workflow/monthly-closing.page';
import {
    completeMonthlyClosingTaskAction,
    removeMonthlyClosingTaskAction
} from '@app/accounting/monthly-closings/store/monthly-closing.action';
import {TaskRemover} from '@app/shared/models/task-remover.model';
import {ContextMenu} from 'primeng/contextmenu';
import {select} from '@ngrx/store';
import {selectMonthlyClosing,} from '@app/accounting/monthly-closings/store/monthly-closing.selector';
import {UntilDestroy, untilDestroyed} from '@ngneat/until-destroy';

@UntilDestroy()
@Component({
    selector: 'lcms-monthly-closing-check-page',
    templateUrl: './monthly-closing-check.page.html',
})
export class MonthlyClosingCheckPage extends MonthlyClosingPage implements OnInit, AfterViewInit {

    override ngOnInit() {
        this.monthlyClosing$ = this.store.pipe(select(selectMonthlyClosing));
        // this.monthlyClosingTransactions$ = this.store.pipe(select(selectMonthlyClosingTransactions));

        this.monthlyClosing$.pipe(untilDestroyed(this)).subscribe(journal => {
            console.log(this.monthlyClosing);
            this.monthlyClosing = journal;
            if (this.monthlyClosing && this.monthlyClosing.referenceNo) {
                // this.store.dispatch(findMonthlyClosingTransactionsAction(this.monthlyClosing));
                this.initializeActionMenu();
                this.initializePrintMenu();
            }
        });

        this.states = [
            {status: 'CHECK', current: false},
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
                this.store.dispatch(completeMonthlyClosingTaskAction({taskId: this.monthlyClosingTask.taskId}));
            }
        });
    }

    removeTask(val: TaskRemover) {
        this.confirmationService.confirm({
            message: 'Are sure you want to perform this action?',
            header: 'Confirm',
            icon: 'pi pi-exclamation-triangle',
            accept: () => {
                this.store.dispatch(removeMonthlyClosingTaskAction({taskId: this.monthlyClosingTask.taskId, body: val}));
            }
        });
    }

}
