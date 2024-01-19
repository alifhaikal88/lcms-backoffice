import {Component, ElementRef, Input, OnDestroy, OnInit, ViewChild} from '@angular/core';
import {FormBuilder, FormGroup} from '@angular/forms';
import {select, Store} from '@ngrx/store';
import {ConfirmationService} from 'primeng/api';
import {Observable} from 'rxjs';
import {Router} from '@angular/router';
import {
    ContributorJournalRecordSummary,
    ContributorJournalRecordSummaryResult
} from "@app/shared/models/contributor-journal.model";
import {UntilDestroy, untilDestroyed} from "@ngneat/until-destroy";
import {LIMIT} from "@app/app.constants";
import {selectContributorJournalRecordResult} from "@app/registry/contributor-journals/store/contributor-journal.selector";
import {ContributorJournalState} from "@app/registry/contributor-journals/store/contributor-journal.state";
import {findRecordContributorJournalsAction} from "@app/registry/contributor-journals/store/contributor-journal.action";

@UntilDestroy()
@Component({
    selector: 'fm-contributor-journal-record-list-page',
    templateUrl: './contributor-journal-record-list.page.html',
})
export class ContributorJournalRecordListPage implements OnInit, OnDestroy {

    @ViewChild('filterRef') filterElm: ElementRef;
    title = 'Search';
    ContributorJournalRecordResult$: Observable<ContributorJournalRecordSummaryResult>;
    searchForm: FormGroup;
    totalRecords = 0;
    hasSearch: boolean = false;
    PAGE_NAME: string = 'ContributorJournalRecordListPage';
    SELECTED_COLUMN = this.PAGE_NAME + '.SelectedColumn';

    _selectedCol: any[] = [];
    cols = [
        {field: 'referenceNo', header: 'Reference No', style: {class: 'col-1'}},
        {field: 'sourceNo', header: '', style: {class: 'col-1'}, format: 'col-1'},
        {field: 'requestedDate', header: 'Requested Date', style: {class: 'col-1'}, format: 'date'},
        {field: 'remarks', header: 'Remarks', style: {class: 'col-4'}},
        {field: 'flowState', header: 'Status', style: {class: 'col-2'}, format: 'flowStatePipe'},
    ];

    constructor(public confirmationService: ConfirmationService,
                public fb: FormBuilder,
                public store: Store<ContributorJournalState>,
                public router: Router) {
    }

    ngOnInit() {
        this.createForm();
        this.ContributorJournalRecordResult$ = this.store.pipe(select(selectContributorJournalRecordResult));
        this.ContributorJournalRecordResult$.pipe(untilDestroyed(this)).subscribe(result => this.totalRecords = result.totalSize);

        this.hasSearch = false;
        this._selectedCol.push(...this.cols.filter(f => f.field == 'referenceNo'));
        this._selectedCol.push(...this.cols.filter(f => f.field == 'createdDate'));
        this._selectedCol.push(...this.cols.filter(f => f.field == 'flowState'));
    }

    @Input() get selectedColumns(): any[] {
        return this._selectedCol;
    }

    set selectedColumns(val: any[]) {
        this._selectedCol = this.cols.filter(col => val.includes(col));
    }

    updateSelectedColumns($event) {
    }

    ngAfterViewInit() {
        this.focusOnInput();
    }

    private createForm() {
        this.searchForm = this.fb.group({
            filter: [''],
            flowState: [null],
            fromDate: [new Date(new Date().getFullYear(), 0)],
            toDate: [new Date()],

        });
    }

    view(evt) {
        this.router.navigate(['/registry/contributor-journal-records/history', evt.data.referenceNo]);
    }

    search() {
        this.store.dispatch(findRecordContributorJournalsAction({
            filter: this.searchForm.get('filter').value,
            page: 1,
            flowState: this.searchForm.get('flowState').value,
            fromDate: this.searchForm.value.fromDate,
            toDate: this.searchForm.value.toDate
        }));
        // this.hasSearch = true;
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
        this.filterElm.nativeElement.focus();
    }

    trackByFn(index, item: ContributorJournalRecordSummary) {
        return item.id;
    };

    loadData($event: any) {
        // if (this.hasSearch) {
        const limit = LIMIT;
        const offset = +$event.first;
        const page = (offset / limit) + 1;
        this.store.dispatch(findRecordContributorJournalsAction({
            filter: this.searchForm.value.filter,
            page: page,
            flowState: this.searchForm.value.flowState,
            fromDate: this.searchForm.value.fromDate,
            toDate: this.searchForm.value.toDate
        }));
        // }
    }

    ngOnDestroy() {
    }
}
