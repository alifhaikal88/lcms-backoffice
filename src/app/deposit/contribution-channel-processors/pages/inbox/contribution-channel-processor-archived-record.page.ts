import {Component, OnDestroy, OnInit} from '@angular/core';
import {FormBuilder, FormGroup} from '@angular/forms';
import {select, Store} from '@ngrx/store';
import {ConfirmationService, SelectItem} from 'primeng/api';
import {Observable} from 'rxjs';
import {Router} from '@angular/router';
import {ContributionChannelProcessorRecordSummaryResult} from "@app/shared/models/contribution-channel-processor.model";
import {UntilDestroy, untilDestroyed} from "@ngneat/until-destroy";
import {LIMIT} from "@app/app.constants";
import {
    selectContributionChannelProcessorRecordResult
} from "@app/deposit/contribution-channel-processors/store/contribution-channel-processor.selector";
import {
    ContributionChannelProcessorState
} from "@app/deposit/contribution-channel-processors/store/contribution-channel-processor.state";
import {
    findArchivedContributionChannelProcessorsAction
} from "@app/deposit/contribution-channel-processors/store/contribution-channel-processor.action";
import {FlowState} from "@app/shared/models/flow-state.enum";

@UntilDestroy()
@Component({
    selector: 'lcms-contribution-channel-processor-archived-record-page',
    templateUrl: './contribution-channel-processor-archived-record.page.html',
})
export class ContributionChannelProcessorArchivedRecordPage implements OnInit, OnDestroy {

    contributionChannelProcessorRecordResult$!: Observable<ContributionChannelProcessorRecordSummaryResult>;
    searchForm: FormGroup;
    totalRecords = 0;

    searchFilter: string = '';
    dateRange: Date[] = []; // Holds start and end date
    statusOptions: SelectItem[]; // Dropdown options for status
    selectedStatus: any; // Selected status


    constructor(public confirmationService: ConfirmationService,
                public fb: FormBuilder,
                public store: Store<ContributionChannelProcessorState>,
                public router: Router) {
        this.searchForm = this.fb.group({
            filter: [''],
            flowState: [FlowState.COMPLETED],
            fromDate: [new Date(new Date().getFullYear(), 0)],
            toDate: [new Date()],
        });
    }

    ngOnInit() {
        this.contributionChannelProcessorRecordResult$ = this.store.pipe(select(selectContributionChannelProcessorRecordResult));
        this.contributionChannelProcessorRecordResult$.pipe(untilDestroyed(this)).subscribe(result => this.totalRecords = result.totalSize);
    }

    ngAfterViewInit() {
        this.focusOnInput();
    }

    viewRecord(evt: any) {
        this.router.navigate(['/deposit/contribution-channel-processors/records', evt.data.referenceNo]);
    }

    search() {
        this.store.dispatch(findArchivedContributionChannelProcessorsAction({
            filter: this.searchForm.controls['filter'].value,
            flowState: this.searchForm.controls['flowState'].value,
            toDate: this.searchForm.controls['toDate'].value,
            fromDate: this.searchForm.controls['fromDate'].value,
            limit: 100,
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
        this.store.dispatch(findArchivedContributionChannelProcessorsAction({
            filter: this.searchForm.controls['filter'].value,
            fromDate: this.searchForm.controls['fromDate'].value,
            toDate: this.searchForm.controls['toDate'].value,
            flowState: this.searchForm.controls['flowState'].value,
            limit: limit,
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
