import {
    AfterViewInit,
    ChangeDetectorRef,
    Component,
    ElementRef,
    Input,
    OnDestroy,
    OnInit,
    ViewChild
} from '@angular/core';
import {Observable} from 'rxjs';
import {ConfirmationService, MenuItem} from 'primeng/api';
import {Location} from '@angular/common';
import {AppState} from '@app/core/core.state';
import {select, Store} from '@ngrx/store';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {Router} from '@angular/router';
import {FileUpload} from 'primeng/fileupload';
import {
    ContributorJournal,
    ContributorJournalTaskSummary,
    initContributorJournal
} from '@app/shared/models/contributor-journal.model';
import {RegistryService} from '@app/services/registry.service';
import {UntilDestroy, untilDestroyed} from '@ngneat/until-destroy';
import {TaskQuerier} from '@app/shared/models/task-querier.model';
import {
    addContributorJournalEntryAction,
    deleteContributorJournalEntryAction,
    updateContributorJournalAction,
    updateContributorJournalEntryAction
} from '@app/registry/contributor-journals/store/contributor-journal.action';
import {ContributorJournalEntry} from '@app/shared/models/contributor-journal-entry.model';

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
    displayEditorDialog = false;
    displayEntryEditorDialog = false;
    displayAboutDialog = false;
    displayRemoveDialog = false;
    displayQueryDialog = false;
    selectedEntry: ContributorJournalEntry | null = null;
    actionMenuItems: MenuItem[] = [];
    printMenuItems: MenuItem[] = [];

    constructor(public confirmationService: ConfirmationService,
                public registryService: RegistryService,
                public fb: FormBuilder,
                public store: Store<AppState>,
                public cdr: ChangeDetectorRef,
                public location: Location,
                public router: Router) {
        this.mainForm = this.fb.group({
            id: [null],
            referenceNo: [null],
            sourceNo: [null],
            description: [null],
            remarks: [null],
            requestedDate: [null],
        });
        this.contributorJournal = null;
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
    //     this.registryService.uploadOtherFile(this.ContributorJournalTask.referenceNo, file)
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
    //     this.registryService.downloadAttachementFile(this.ContributorJournalTask.referenceNo, filename);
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
        //this.store.dispatch(addContributorJournalEntryAction({ContributorJournal: this.ContributorJournal, entry}));
    }

    onUpdateEntry(entry: ContributorJournalEntry): void {
        //this.store.dispatch(updateContributorJournalEntryAction({ContributorJournal: this.ContributorJournal, entry}));
    }

    onDeleteEntry(entry: ContributorJournalEntry): void {
        this.confirmationService.confirm({
            message: 'Are you sure that you want to perform this action?',
            header: 'Delete entry',
            accept: () => {
                this.store.dispatch(deleteContributorJournalEntryAction({
                    contributorJournal: this.contributorJournal || initContributorJournal,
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
        this.router.navigate(['registry/contributor-journals/assigned']);
    }

    ngAfterViewInit() {
    }

    ngOnDestroy() {
    }
}

