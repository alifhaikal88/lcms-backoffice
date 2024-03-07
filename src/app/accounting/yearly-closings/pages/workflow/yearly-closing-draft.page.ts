import {AfterViewInit, Component, OnInit} from '@angular/core';
import {YearlyClosingPage} from '@app/accounting/yearly-closings/pages/workflow/yearly-closing.page';
import {
    completeYearlyClosingTaskAction,
    removeYearlyClosingTaskAction
} from '@app/accounting/yearly-closings/store/yearly-closing.action';
import {TaskRemover} from '@app/shared/models/task-remover.model';
import {ContextMenu} from 'primeng/contextmenu';
import {select} from '@ngrx/store';
import {selectYearlyClosing,} from '@app/accounting/yearly-closings/store/yearly-closing.selector';
import {UntilDestroy, untilDestroyed} from '@ngneat/until-destroy';

@UntilDestroy()
@Component({
    selector: 'lcms-yearly-closing-draft-page',
    templateUrl: './yearly-closing-draft.page.html',
})
export class YearlyClosingDraftPage extends YearlyClosingPage implements OnInit, AfterViewInit {

    override ngOnInit() {
        this.yearlyClosing$ = this.store.pipe(select(selectYearlyClosing));
        // this.yearlyClosingTransactions$ = this.store.pipe(select(selectYearlyClosingTransactions));

        this.yearlyClosing$.pipe(untilDestroyed(this)).subscribe(journal => {
            console.log(this.yearlyClosing);
            this.yearlyClosing = journal;
            if (this.yearlyClosing && this.yearlyClosing.referenceNo) {
                // this.store.dispatch(findYearlyClosingTransactionsAction(this.yearlyClosing));
                this.initializeActionMenu();
                this.initializePrintMenu();
            }
        });

        this.states = [
            {status: 'DRAFT', current: false},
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
                this.store.dispatch(completeYearlyClosingTaskAction({taskId: this.yearlyClosingTask.taskId}));
            }
        });
    }

    removeTask(val: TaskRemover) {
        this.confirmationService.confirm({
            message: 'Are sure you want to perform this action?',
            header: 'Confirm',
            icon: 'pi pi-exclamation-triangle',
            accept: () => {
                this.store.dispatch(removeYearlyClosingTaskAction({taskId: this.yearlyClosingTask.taskId, body: val}));
            }
        });
    }

}
