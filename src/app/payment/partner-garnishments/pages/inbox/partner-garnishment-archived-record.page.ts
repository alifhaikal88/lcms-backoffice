import {Component, OnDestroy, OnInit} from '@angular/core';
import {FormBuilder, FormGroup} from '@angular/forms';
import {select, Store} from '@ngrx/store';
import {ConfirmationService, SelectItem} from 'primeng/api';
import {Observable} from 'rxjs';
import {Router} from '@angular/router';
import {PartnerGarnishmentRecordSummaryResult} from "@app/shared/models/partner-garnishment.model";
import {UntilDestroy, untilDestroyed} from "@ngneat/until-destroy";
import {LIMIT} from "@app/app.constants";
import {selectPartnerGarnishmentRecordResult} from "../../store/partner-garnishment.selector";
import {PartnerGarnishmentState} from "@app/payment/partner-garnishments/store/partner-garnishment.state";
import {
    findArchivedPartnerGarnishmentsAction
} from "@app/payment/partner-garnishments/store/partner-garnishment.action";

@UntilDestroy()
@Component({
    selector: 'lcms-partner-garnishment-archived-record-page',
    templateUrl: './partner-garnishment-archived-record.page.html',
})
export class PartnerGarnishmentArchivedRecordPage implements OnInit, OnDestroy {

    partnerGarnishmentRecordResult$!: Observable<PartnerGarnishmentRecordSummaryResult>;
    searchForm: FormGroup;
    totalRecords = 0;

    searchFilter: string = '';
    dateRange: Date[] = []; // Holds start and end date
    statusOptions: SelectItem[]; // Dropdown options for status
    selectedStatus: any; // Selected status


    constructor(public confirmationService: ConfirmationService,
                public fb: FormBuilder,
                public store: Store<PartnerGarnishmentState>,
                public router: Router) {
        this.searchForm = this.fb.group({
            filter: [''],
            flowState: [null],
            fromDate: [new Date(new Date().getFullYear(), 0)],
            toDate: [new Date()],
        });
    }

    ngOnInit() {
        this.partnerGarnishmentRecordResult$ = this.store.pipe(select(selectPartnerGarnishmentRecordResult));
        this.partnerGarnishmentRecordResult$.pipe(untilDestroyed(this)).subscribe(result => this.totalRecords = result.totalSize);
    }

    ngAfterViewInit() {
        this.focusOnInput();
    }

    viewRecord(evt: any) {
        this.router.navigate(['/payment/partner-garnishments/records', evt.data.referenceNo]);
    }

    search() {
        this.store.dispatch(findArchivedPartnerGarnishmentsAction({
            filter: this.searchForm.controls['filter'].value,
            fromDate: this.searchForm.controls['fromDate'].value,
            toDate: this.searchForm.controls['toDate'].value,
            flowState: this.searchForm.controls['flowState'].value,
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
        this.store.dispatch(findArchivedPartnerGarnishmentsAction({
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
