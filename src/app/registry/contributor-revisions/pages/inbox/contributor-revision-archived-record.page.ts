import {Component, ElementRef, Input, OnDestroy, OnInit, ViewChild} from '@angular/core';
import {FormBuilder, FormGroup} from '@angular/forms';
import {select, Store} from '@ngrx/store';
import {ConfirmationService, SelectItem} from 'primeng/api';
import {Observable} from 'rxjs';
import {Router} from '@angular/router';
import {
    ContributorRevisionRecordSummary,
    ContributorRevisionRecordSummaryResult
} from "@app/shared/models/contributor-revision.model";
import {UntilDestroy, untilDestroyed} from "@ngneat/until-destroy";
import {LIMIT} from "@app/app.constants";
import {selectContributorRevisionRecordResult} from "../../store/contributor-revision.selector";
import {ContributorRevisionState} from "../../store/contributor-revision.state";
import {findRecordContributorRevisionsAction} from "../../store/contributor-revision.action";

@UntilDestroy()
@Component({
    selector: 'lcms-contributor-revision-archived-record-page',
    templateUrl: './contributor-revision-archived-record.page.html',
})
export class ContributorRevisionArchivedRecordPage implements OnInit, OnDestroy {

    contributorRevisionRecordResult$!: Observable<ContributorRevisionRecordSummaryResult>;
    searchForm: FormGroup;
    totalRecords = 0;

    searchFilter: string = '';
    dateRange: Date[] = []; // Holds start and end date
    statusOptions: SelectItem[]; // Dropdown options for status
    selectedStatus: any; // Selected status


    constructor(public confirmationService: ConfirmationService,
                public fb: FormBuilder,
                public store: Store<ContributorRevisionState>,
                public router: Router) {
        this.searchForm = this.fb.group({
            filter: [''],
            flowState: [null],
            fromDate: [new Date(new Date().getFullYear(), 0)],
            toDate: [new Date()],
        });
    }

    ngOnInit() {
        this.contributorRevisionRecordResult$ = this.store.pipe(select(selectContributorRevisionRecordResult));
        this.contributorRevisionRecordResult$.pipe(untilDestroyed(this)).subscribe(result => this.totalRecords = result.totalSize);
    }
    ngAfterViewInit() {
        this.focusOnInput();
    }

    viewRecord(evt:any) {
        this.router.navigate(['/registry/contributor-revisions/records', evt.data.referenceNo]);
    }

    search() {
        this.store.dispatch(findRecordContributorRevisionsAction({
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
        this.store.dispatch(findRecordContributorRevisionsAction({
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
