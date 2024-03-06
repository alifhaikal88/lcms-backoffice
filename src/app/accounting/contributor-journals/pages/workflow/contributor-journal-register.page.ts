import {AfterViewInit, Component, OnInit} from '@angular/core';
import {ContributorJournalPage} from '@app/accounting/contributor-journals/pages/workflow/contributor-journal.page';
import {
    completeContributorJournalTaskAction,
    findContributorJournalEntriesAction,
    findContributorJournalTransactionsAction,
    removeContributorJournalTaskAction
} from '@app/accounting/contributor-journals/store/contributor-journal.action';
import {TaskRemover} from '@app/shared/models/task-remover.model';
import {ContextMenu} from 'primeng/contextmenu';
import {select} from '@ngrx/store';
import {
    selectContributorJournal,
    selectContributorJournalEntries,
    selectContributorJournalTransactions,
} from '@app/accounting/contributor-journals/store/contributor-journal.selector';
import {UntilDestroy, untilDestroyed} from '@ngneat/until-destroy';

@UntilDestroy()
@Component({
    selector: 'lcms-contributor-journal-register-page',
    templateUrl: './contributor-journal-register.page.html',
})
export class ContributorJournalRegisterPage extends ContributorJournalPage implements OnInit, AfterViewInit {

    override ngOnInit() {
        this.contributorJournal$ = this.store.pipe(select(selectContributorJournal));
        this.contributorJournalEntries$ = this.store.pipe(select(selectContributorJournalEntries));
        this.contributorJournalTransactions$ = this.store.pipe(select(selectContributorJournalTransactions));

        this.contributorJournal$.pipe(untilDestroyed(this)).subscribe(journal => {
            console.log(this.contributorJournal);
            this.contributorJournal = journal;
            if (this.contributorJournal && this.contributorJournal.referenceNo) {
                this.store.dispatch(findContributorJournalEntriesAction(this.contributorJournal));
                this.store.dispatch(findContributorJournalTransactionsAction(this.contributorJournal));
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
                this.store.dispatch(completeContributorJournalTaskAction({taskId: this.contributorJournalTask.taskId}));
            }
        });
    }

    removeTask(val: TaskRemover) {
        this.confirmationService.confirm({
            message: 'Are sure you want to perform this action?',
            header: 'Confirm',
            icon: 'pi pi-exclamation-triangle',
            accept: () => {
                this.store.dispatch(removeContributorJournalTaskAction({taskId: this.contributorJournalTask.taskId, body: val}));
            }
        });
    }

}
