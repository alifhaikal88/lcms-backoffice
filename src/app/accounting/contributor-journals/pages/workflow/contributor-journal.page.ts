import {AfterViewInit, ChangeDetectorRef, Component, Input, OnDestroy, OnInit} from '@angular/core';
import {Observable} from 'rxjs';
import {ConfirmationService, MenuItem} from 'primeng/api';
import {Location} from '@angular/common';
import {AppState} from '@app/core/core.state';
import {select, Store} from '@ngrx/store';
import {FormBuilder, FormGroup} from '@angular/forms';
import {Router} from '@angular/router';
import {ContributorJournal, ContributorJournalTaskSummary} from '@app/shared/models/contributor-journal.model';
import {AccountingService} from '@app/services/accounting.service';
import {UntilDestroy} from '@ngneat/until-destroy';
import {TaskQuerier} from '@app/shared/models/task-querier.model';
import {
    addContributorJournalEntryAction,
    deleteContributorJournalEntryAction,
    updateContributorJournalAction,
    updateContributorJournalEntryAction
} from '@app/accounting/contributor-journals/store/contributor-journal.action';
import {ContributorJournalEntry} from '@app/shared/models/contributor-journal-entry.model';
import {
    selectContributorJournalEntries,
    selectContributorJournalTransactions
} from "@app/accounting/contributor-journals/store/contributor-journal.selector";
import {ContributorJournalTransaction} from "@app/shared/models/contributor-journal-transaction.model";

@UntilDestroy()
@Component({
    selector: 'lcms-contributor-journal-page',
    template: ''
})
export class ContributorJournalPage implements OnInit, OnDestroy, AfterViewInit {
    @Input() contributorJournalTask!: ContributorJournalTaskSummary;
    mainForm: FormGroup;
    totalAmount = 0;
    contributorJournal$!: Observable<ContributorJournal>;
    contributorJournal: ContributorJournal | null;
    contributorJournalEntries$!: Observable<ContributorJournalEntry[]>;
    contributorJournalTransactions$!: Observable<ContributorJournalTransaction[]>;
    displayEditorDialog = false;
    displayEntryEditorDialog = false;
    displayAboutDialog = false;
    displayRemoveDialog = false;
    displayQueryDialog = false;
    selectedEntry: ContributorJournalEntry | null = null;
    actionMenuItems: MenuItem[] = [];
    printMenuItems: MenuItem[] = [];
    states: any[] = [];

    constructor(public confirmationService: ConfirmationService,
                public accountingService: AccountingService,
                public fb: FormBuilder,
                public store: Store<AppState>,
                public cdr: ChangeDetectorRef,
                public location: Location,
                public router: Router) {
        this.contributorJournal = null;
        this.contributorJournalEntries$ = this.store.pipe(select(selectContributorJournalEntries));
        this.contributorJournalTransactions$ = this.store.pipe(select(selectContributorJournalTransactions));
    }

    ngOnInit() {
    }

    queryTask(val: TaskQuerier) {
        // this.store.dispatch(
        //     queryContributorJournalTaskAction({
        //         taskId: this.ContributorJournalTask.taskId,
        //         body: {queryComment: val.queryComment, flowStateCandidate: val.flowStateCandidate}
        //     })
        // );
    }


    // handleUploadOtherFile(event: any) {
    //     let file = event.files[0];
    //     this.accountingService.uploadOtherFile(this.ContributorJournalTask.referenceNo, file)
    //         .toPromise()
    //         .then(value => {
    //             this.mainForm.patchValue({otherFile: value.filename});
    //             this.uploader4.clear();
    //         })
    //         .catch(err => {
    //             this.store.dispatch(new ToastErrorOpen({
    //                 detail: `Upload error`
    //             }));
    //         });
    // }

    // downloadFile(filename: string) {
    //     this.accountingService.downloadAttachementFile(this.ContributorJournalTask.referenceNo, filename);
    // }


    showEditorDialog() {
        this.displayEditorDialog = true;
    }

    hideEditorDialog() {
        this.displayEditorDialog = false;
    }


    onUpdate(journal: ContributorJournal) {
        this.confirmationService.confirm({
            message: 'Are sure you want to perform this action?',
            header: 'Confirm',
            icon: 'pi pi-exclamation-triangle',
            accept: () => {
                this.store.dispatch(updateContributorJournalAction(journal));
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

    editEntry(entry: ContributorJournalEntry) {
        this.selectedEntry = entry;
        this.showEntryEditor();
    }

    showEntryEditor(): void {
        this.displayEntryEditorDialog = true;
    }

    hideEntryEditor(): void {
        this.displayEntryEditorDialog = false;
    }

    onAddEntry(entry: ContributorJournalEntry): void {
        this.store.dispatch(addContributorJournalEntryAction({journal: this.contributorJournal, entry: entry}));
    }

    onUpdateEntry(entry: ContributorJournalEntry): void {
        this.store.dispatch(updateContributorJournalEntryAction({journal: this.contributorJournal, entry: entry}));
    }

    onDeleteEntry(entry: ContributorJournalEntry): void {
        this.confirmationService.confirm({
            message: 'Are you sure that you want to perform this action?',
            header: 'Delete entry',
            accept: () => {
                this.store.dispatch(deleteContributorJournalEntryAction({
                    journal: this.contributorJournal,
                    entry
                }));
                this.hideEntryEditor();
            }
        });
    }

    goBack() {
        this.location.back();
    }

    back() {
        this.router.navigate(['accounting/contributor-journals/inbox/assigned']);
    }

    ngAfterViewInit() {
    }

    ngOnDestroy() {
    }
}

