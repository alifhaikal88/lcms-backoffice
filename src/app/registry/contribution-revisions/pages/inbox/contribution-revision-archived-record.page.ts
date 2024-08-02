import {Component, OnDestroy, OnInit} from '@angular/core';
import {FormBuilder, FormGroup} from '@angular/forms';
import {select, Store} from '@ngrx/store';
import {ConfirmationService, SelectItem} from 'primeng/api';
import {Observable} from 'rxjs';
import {Router} from '@angular/router';
import {ContributionRevisionRecordSummaryResult} from "@app/shared/models/contribution-revision.model";
import {UntilDestroy, untilDestroyed} from "@ngneat/until-destroy";
import {LIMIT} from "@app/app.constants";
import {selectContributionRevisionRecordResult} from "../../store/contribution-revision.selector";
import {ContributionRevisionState} from "../../store/contribution-revision.state";
import {
    findArchivedContributionRevisionsAction
} from "@app/registry/contribution-revisions/store/contribution-revision.action";

@UntilDestroy()
@Component({
    selector: 'lcms-contribution-revision-archived-record-page',
    templateUrl: './contribution-revision-archived-record.page.html',
})
export class ContributionRevisionArchivedRecordPage implements OnInit, OnDestroy {

    contributionRevisionRecordResult$!: Observable<ContributionRevisionRecordSummaryResult>;
    searchForm: FormGroup;
    totalRecords = 0;

    searchFilter: string = '';
    dateRange: Date[] = []; // Holds start and end date
    statusOptions: SelectItem[]; // Dropdown options for status
    selectedStatus: any; // Selected status
    protected readonly LIMIT = LIMIT;
    limit: number = this.LIMIT;

    constructor(public confirmationService: ConfirmationService,
                public fb: FormBuilder,
                public store: Store<ContributionRevisionState>,
                public router: Router) {
        this.searchForm = this.fb.group({
            filter: [''],
            flowState: [null],
            fromDate: [new Date(new Date().getFullYear(), 0)],
            toDate: [new Date()],
        });
    }

    ngOnInit() {
        this.contributionRevisionRecordResult$ = this.store.pipe(select(selectContributionRevisionRecordResult));
        this.contributionRevisionRecordResult$.pipe(untilDestroyed(this)).subscribe(result => this.totalRecords = result.totalSize);
    }
    ngAfterViewInit() {
        this.focusOnInput();
    }

    viewRecord(evt:any) {
        this.router.navigate(['/registry/contribution-revisions/records', evt.data.referenceNo]);
    }

    search() {
        this.store.dispatch(findArchivedContributionRevisionsAction({
            filter: this.searchForm.controls['filter'].value,
            fromDate: this.searchForm.controls['fromDate'].value,
            toDate: this.searchForm.controls['toDate'].value,
            flowState: this.searchForm.controls['flowState'].value,
            limit: this.limit,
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
        this.limit = +$event.rows || 10;
        const offset = +$event.first || 0;
        const page = (offset / this.limit) + 1;
        this.store.dispatch(findArchivedContributionRevisionsAction({
            filter: this.searchForm.controls['filter'].value,
            fromDate: this.searchForm.controls['fromDate'].value,
            toDate: this.searchForm.controls['toDate'].value,
            flowState: this.searchForm.controls['flowState'].value,
            limit: this.limit,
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
