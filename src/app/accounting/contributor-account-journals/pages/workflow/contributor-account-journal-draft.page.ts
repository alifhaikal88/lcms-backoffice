import {AfterViewInit, Component, OnInit} from '@angular/core';
import {
    ContributorAccountJournalPage
} from '@app/accounting/contributor-account-journals/pages/workflow/contributor-account-journal.page';
import {
    completeContributorAccountJournalTaskAction,
    findContributorAccountJournalEntriesAction,
    findContributorAccountJournalTransactionsAction,
    removeContributorAccountJournalTaskAction
} from '@app/accounting/contributor-account-journals/store/contributor-account-journal.action';
import {TaskRemover} from '@app/shared/models/task-remover.model';
import {ContextMenu} from 'primeng/contextmenu';
import {select} from '@ngrx/store';
import {
    selectContributorAccountJournal,
    selectContributorAccountJournalEntries,
    selectContributorAccountJournalTransactions,
} from '@app/accounting/contributor-account-journals/store/contributor-account-journal.selector';
import {UntilDestroy, untilDestroyed} from '@ngneat/until-destroy';

@UntilDestroy()
@Component({
    selector: 'lcms-contributor-account-journal-draft-page',
    templateUrl: './contributor-account-journal-draft.page.html',
})
export class ContributorAccountJournalDraftPage extends ContributorAccountJournalPage implements OnInit, AfterViewInit {

    override ngOnInit() {
        this.contributorAccountJournal$ = this.store.pipe(select(selectContributorAccountJournal));
        this.contributorAccountJournalEntries$ = this.store.pipe(select(selectContributorAccountJournalEntries));
        this.contributorAccountJournalTransactions$ = this.store.pipe(select(selectContributorAccountJournalTransactions));

        this.contributorAccountJournal$.pipe(untilDestroyed(this)).subscribe(journal => {
            console.log(this.contributorAccountJournal);
            this.contributorAccountJournal = journal;
            if (this.contributorAccountJournal && this.contributorAccountJournal.referenceNo) {
                this.store.dispatch(findContributorAccountJournalEntriesAction(this.contributorAccountJournal));
                this.store.dispatch(findContributorAccountJournalTransactionsAction(this.contributorAccountJournal));
                this.initializeActionMenu();
                this.initializePrintMenu();
            }
        });

        this.contributorAccountJournalTransactions$.pipe(untilDestroyed(this)).subscribe(txs => {
            this.totalDebit = txs.reduce((sum, current) => sum + (current.debit || 0), 0);
            this.totalCredit = txs.reduce((sum, current) => sum + (current.credit || 0), 0);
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
                this.store.dispatch(completeContributorAccountJournalTaskAction({taskId: this.contributorAccountJournalTask.taskId}));
            }
        });
    }

    removeTask(val: TaskRemover) {
        this.confirmationService.confirm({
            message: 'Are sure you want to perform this action?',
            header: 'Confirm',
            icon: 'pi pi-exclamation-triangle',
            accept: () => {
                this.store.dispatch(removeContributorAccountJournalTaskAction({
                    taskId: this.contributorAccountJournalTask.taskId,
                    body: val
                }));
            }
        });
    }

}
