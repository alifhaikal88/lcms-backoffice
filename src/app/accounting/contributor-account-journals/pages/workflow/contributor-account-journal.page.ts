import {AfterViewInit, ChangeDetectorRef, Component, Input, OnDestroy, OnInit} from '@angular/core';
import {Observable} from 'rxjs';
import {ConfirmationService, MenuItem} from 'primeng/api';
import {Location} from '@angular/common';
import {AppState} from '@app/core/core.state';
import {select, Store} from '@ngrx/store';
import {FormBuilder, FormGroup} from '@angular/forms';
import {Router} from '@angular/router';
import {
    ContributorAccountJournal,
    ContributorAccountJournalTaskSummary
} from '@app/shared/models/contributor-account-journal.model';
import {AccountingService} from '@app/services/accounting.service';
import {UntilDestroy} from '@ngneat/until-destroy';
import {
    addContributorAccountJournalEntryAction,
    addContributorAccountJournalTransactionAction,
    deleteContributorAccountJournalEntryAction,
    deleteContributorAccountJournalTransactionAction,
    updateContributorAccountJournalAction,
    updateContributorAccountJournalEntryAction,
    updateContributorAccountJournalTransactionAction
} from '@app/accounting/contributor-account-journals/store/contributor-account-journal.action';
import {ContributorAccountJournalEntry} from '@app/shared/models/contributor-account-journal-entry.model';
import {
    selectContributorAccountJournalEntries,
    selectContributorAccountJournalTransactions
} from "@app/accounting/contributor-account-journals/store/contributor-account-journal.selector";
import {ContributorAccountJournalTransaction} from "@app/shared/models/contributor-account-journal-transaction.model";
import {FlowState} from "@app/shared/models/flow-state.enum";

@UntilDestroy()
@Component({
    selector: 'lcms-contributor-account-journal-page',
    template: ''
})
export class ContributorAccountJournalPage implements OnInit, OnDestroy, AfterViewInit {
    @Input() contributorAccountJournalTask!: ContributorAccountJournalTaskSummary;
    mainForm: FormGroup;
    totalAmount = 0;
    contributorAccountJournal$!: Observable<ContributorAccountJournal>;
    contributorAccountJournal: ContributorAccountJournal | null;
    contributorAccountJournalEntries$!: Observable<ContributorAccountJournalEntry[]>;
    contributorAccountJournalTransactions$!: Observable<ContributorAccountJournalTransaction[]>;
    totalDebit = 0;
    totalCredit = 0;
    displayEditorDialog = false;
    displayEntryEditorDialog = false;
    displayTransactionEditorDialog = false;
    displayAboutDialog = false;
    displayRemoveDialog = false;
    displayQueryDialog = false;
    selectedEntry: ContributorAccountJournalEntry | null = null;
    selectedTransaction: ContributorAccountJournalTransaction | null = null;
    actionMenuItems: MenuItem[] = [];
    printMenuItems: MenuItem[] = [];
    states = [FlowState.DRAFTED, FlowState.REGISTERED, FlowState.VERIFIED, FlowState.APPROVED];

    constructor(public confirmationService: ConfirmationService,
                public accountingService: AccountingService,
                public fb: FormBuilder,
                public store: Store<AppState>,
                public cdr: ChangeDetectorRef,
                public location: Location,
                public router: Router) {
        this.contributorAccountJournal = null;
        this.contributorAccountJournalEntries$ = this.store.pipe(select(selectContributorAccountJournalEntries));
        this.contributorAccountJournalTransactions$ = this.store.pipe(select(selectContributorAccountJournalTransactions));
    }

    ngOnInit() {
    }

    showEditorDialog() {
        this.displayEditorDialog = true;
    }

    hideEditorDialog() {
        this.displayEditorDialog = false;
    }


    onUpdate(journal: ContributorAccountJournal) {
        this.confirmationService.confirm({
            message: 'Are sure you want to perform this action?',
            header: 'Confirm',
            icon: 'pi pi-exclamation-triangle',
            accept: () => {
                this.store.dispatch(updateContributorAccountJournalAction(journal));
            }
        });
    }


    showAboutDialog() {
        this.displayAboutDialog = true;
    }

    hideAboutDialog() {
        this.displayAboutDialog = false;
    }

    showRemoveDialog() {
        this.displayRemoveDialog = true;
    }

    hideRemoveDialog() {
        this.displayRemoveDialog = false;
    }

    showQueryDialog() {
        this.displayQueryDialog = true;
    }

    hideQueryDialog() {
        this.displayQueryDialog = false;
    }

    addEntry() {
        this.selectedEntry = null;
        this.showEntryEditor();
    }

    editEntry(entry: ContributorAccountJournalEntry) {
        this.selectedEntry = entry;
        this.showEntryEditor();
    }

    showEntryEditor(): void {
        this.displayEntryEditorDialog = true;
    }

    hideEntryEditor(): void {
        this.displayEntryEditorDialog = false;
    }

    onAddEntry(entry: ContributorAccountJournalEntry): void {
        this.store.dispatch(addContributorAccountJournalEntryAction({journal: this.contributorAccountJournal, entry: entry}));
    }

    onUpdateEntry(entry: ContributorAccountJournalEntry): void {
        this.store.dispatch(updateContributorAccountJournalEntryAction({journal: this.contributorAccountJournal, entry: entry}));
    }

    onDeleteEntry(entry: ContributorAccountJournalEntry): void {
        this.confirmationService.confirm({
            message: 'Are you sure that you want to perform this action?',
            header: 'Delete entry',
            accept: () => {
                this.store.dispatch(deleteContributorAccountJournalEntryAction({
                    journal: this.contributorAccountJournal,
                    entry
                }));
                this.hideEntryEditor();
            }
        });
    }

    addTransaction() {
        this.selectedTransaction = null;
        this.showTransactionEditor();
    }

    editTransaction(transaction: ContributorAccountJournalTransaction) {
        this.selectedTransaction = transaction;
        this.showTransactionEditor();
    }

    showTransactionEditor(): void {
        this.displayTransactionEditorDialog = true;
    }

    hideTransactionEditor(): void {
        this.displayTransactionEditorDialog = false;
    }

    onAddTransaction(transaction: ContributorAccountJournalTransaction): void {
        this.store.dispatch(addContributorAccountJournalTransactionAction({journal: this.contributorAccountJournal, transaction: transaction}));
    }

    onUpdateTransaction(transaction: ContributorAccountJournalTransaction): void {
        this.store.dispatch(updateContributorAccountJournalTransactionAction({journal: this.contributorAccountJournal, transaction: transaction}));
    }

    onDeleteTransaction(transaction: ContributorAccountJournalTransaction): void {
        this.confirmationService.confirm({
            message: 'Are you sure that you want to perform this action?',
            header: 'Delete transaction',
            accept: () => {
                this.store.dispatch(deleteContributorAccountJournalTransactionAction({
                    journal: this.contributorAccountJournal,
                    transaction
                }));
                this.hideTransactionEditor();
            }
        });
    }

    goBack() {
        this.location.back();
    }

    back() {
        this.router.navigate(['accounting/contributor-account-journals/inbox/assigned']);
    }

    ngAfterViewInit() {
    }

    ngOnDestroy() {
    }
}

