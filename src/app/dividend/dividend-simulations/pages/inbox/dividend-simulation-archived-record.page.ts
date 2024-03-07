import {Component, OnDestroy, OnInit} from '@angular/core';
import {FormBuilder, FormGroup} from '@angular/forms';
import {select, Store} from '@ngrx/store';
import {ConfirmationService, SelectItem} from 'primeng/api';
import {Observable} from 'rxjs';
import {Router} from '@angular/router';
import {DividendSimulationRecordSummaryResult} from "@app/shared/models/dividend-simulation.model";
import {UntilDestroy, untilDestroyed} from "@ngneat/until-destroy";
import {LIMIT} from "@app/app.constants";
import {selectDividendSimulationRecordResult} from "../../store/dividend-simulation.selector";
import {DividendSimulationState} from "../../store/dividend-simulation.state";
import {findRecordDividendSimulationsAction} from "../../store/dividend-simulation.action";

@UntilDestroy()
@Component({
    selector: 'lcms-dividend-simulation-archived-record-page',
    templateUrl: './dividend-simulation-archived-record.page.html',
})
export class DividendSimulationArchivedRecordPage implements OnInit, OnDestroy {

    dividendSimulationRecordResult$!: Observable<DividendSimulationRecordSummaryResult>;
    searchForm: FormGroup;
    totalRecords = 0;

    searchFilter: string = '';
    dateRange: Date[] = []; // Holds start and end date
    statusOptions: SelectItem[]; // Dropdown options for status
    selectedStatus: any; // Selected status


    constructor(public confirmationService: ConfirmationService,
                public fb: FormBuilder,
                public store: Store<DividendSimulationState>,
                public router: Router) {
        this.searchForm = this.fb.group({
            filter: [''],
            flowState: [null],
            fromDate: [new Date(new Date().getFullYear(), 0)],
            toDate: [new Date()],
        });
    }

    ngOnInit() {
        this.dividendSimulationRecordResult$ = this.store.pipe(select(selectDividendSimulationRecordResult));
        this.dividendSimulationRecordResult$.pipe(untilDestroyed(this)).subscribe(result => this.totalRecords = result.totalSize);
    }
    ngAfterViewInit() {
        this.focusOnInput();
    }

    viewRecord(evt:any) {
        this.router.navigate(['/dividend/dividend-simulations/records', evt.data.referenceNo]);
    }

    search() {
        this.store.dispatch(findRecordDividendSimulationsAction({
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
        this.store.dispatch(findRecordDividendSimulationsAction({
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
