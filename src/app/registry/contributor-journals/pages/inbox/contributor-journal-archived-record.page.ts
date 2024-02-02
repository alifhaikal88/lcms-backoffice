import {Component, ElementRef, Input, OnDestroy, OnInit, ViewChild} from '@angular/core';
import {FormBuilder, FormGroup} from '@angular/forms';
import {select, Store} from '@ngrx/store';
import {ConfirmationService, SelectItem} from 'primeng/api';
import {Observable} from 'rxjs';
import {Router} from '@angular/router';
import {
    ContributorJournalRecordSummary,
    ContributorJournalRecordSummaryResult
} from "@app/shared/models/contributor-journal.model";
import {UntilDestroy, untilDestroyed} from "@ngneat/until-destroy";
import {LIMIT} from "@app/app.constants";
import {selectContributorJournalRecordResult} from "../../store/contributor-journal.selector";
import {ContributorJournalState} from "../../store/contributor-journal.state";
import {findRecordContributorJournalsAction} from "../../store/contributor-journal.action";

@UntilDestroy()
@Component({
    selector: 'lcms-contributor-journal-archived-record-page',
    templateUrl: './contributor-journal-archived-record.page.html',
})
export class ContributorJournalArchivedRecordPage implements OnInit, OnDestroy {

    contributorJournalRecordResult$!: Observable<ContributorJournalRecordSummaryResult>;
    searchForm: FormGroup;
    totalRecords = 0;

    searchFilter: string = '';
    dateRange: Date[] = []; // Holds start and end date
    statusOptions: SelectItem[]; // Dropdown options for status
    selectedStatus: any; // Selected status


    constructor(public confirmationService: ConfirmationService,
                public fb: FormBuilder,
                public store: Store<ContributorJournalState>,
                public router: Router) {
        this.searchForm = this.fb.group({
            filter: [''],
            flowState: [null],
            fromDate: [new Date(new Date().getFullYear(), 0)],
            toDate: [new Date()],
        });
    }

    ngOnInit() {
        this.contributorJournalRecordResult$ = this.store.pipe(select(selectContributorJournalRecordResult));
        this.contributorJournalRecordResult$.pipe(untilDestroyed(this)).subscribe(result => this.totalRecords = result.totalSize);
    }
    ngAfterViewInit() {
        this.focusOnInput();
    }

    viewRecord(evt:any) {
        this.router.navigate(['/registry/contributor-journals/records', evt.data.referenceNo]);
    }

    search() {
        this.store.dispatch(findRecordContributorJournalsAction({
            filter: this.searchForm.controls['filter'].value,
            flowState: this.searchForm.controls['flowState'].value,
            fromDate: this.searchForm.controls['fromDate'].value,
            toDate: this.searchForm.controls['toDate'].value,
            page: 1,
        }));
    }

    resetSearchForm() {
        this.searchForm.reset({
            filter: '',
            flowState: ' ',
            fromDate: new Date(new Date().getFullYear(), 0),
            toDate: new Date()
        });
        this.focusOnInput();
        // this.hasSearch = false;
        this.search();
    }

    // private focusOnInput() {
    //     setTimeout(() => {
    //         this.filterElm.nativeElement.focus();
    //     }, 0);
    // }

    focusOnInput() {
    }

    loadArchivedRecords($event: any) {
        // if (this.hasSearch) {
        const limit = LIMIT;
        const offset = +$event.first;
        const page = (offset / limit) + 1;
        this.store.dispatch(findRecordContributorJournalsAction({
            filter: this.searchForm.controls['filter'].value,
            flowState: this.searchForm.controls['flowState'].value,
            fromDate: this.searchForm.controls['fromDate'].value,
            toDate: this.searchForm.controls['toDate'].value,
            page: page,
        }));
        // }
    }

    onGlobalFilter(event: Event) {
        var filter = (event.target as HTMLInputElement).value;
    }

    ngOnDestroy() {
    }
}
