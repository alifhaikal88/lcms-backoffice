import {Component, ElementRef, Input, OnDestroy, OnInit, ViewChild} from '@angular/core';
import {FormBuilder, FormGroup} from '@angular/forms';
import {select, Store} from '@ngrx/store';
import {ConfirmationService} from 'primeng/api';
import {Observable} from 'rxjs';
import {Router} from '@angular/router';
import {
    UserApplicationRecordSummary,
    UserApplicationRecordSummaryResult
} from "@app/shared/models/user-application.model";
import {UntilDestroy, untilDestroyed} from "@ngneat/until-destroy";
import {LIMIT} from "@app/app.constants";
import {selectUserApplicationRecordResult} from "@app/identity/user-applications/store/user-application.selector";
import {UserApplicationState} from "@app/identity/user-applications/store/user-application.state";
import {findRecordUserApplicationsAction} from "@app/identity/user-applications/store/user-application.action";

@UntilDestroy()
@Component({
    selector: 'lcms-user-application-record-list-page',
    templateUrl: './user-application-record-list.page.html',
})
export class UserApplicationRecordListPage implements OnInit, OnDestroy {

    @ViewChild('filterRef') filterElm!: ElementRef;
    title = 'Search';
    userApplicationRecordResult$!: Observable<UserApplicationRecordSummaryResult>;
    searchForm: FormGroup;
    totalRecords = 0;
    hasSearch: boolean = false;
    PAGE_NAME: string = 'UserApplicationRecordListPage';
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
                public store: Store<UserApplicationState>,
                public router: Router) {
        this.searchForm = this.fb.group({
            filter: [''],
            flowState: [null],
            fromDate: [new Date(new Date().getFullYear(), 0)],
            toDate: [new Date()],
        });
    }

    ngOnInit() {
        this.userApplicationRecordResult$ = this.store.pipe(select(selectUserApplicationRecordResult));
        this.userApplicationRecordResult$.pipe(untilDestroyed(this)).subscribe(result => this.totalRecords = result.totalSize);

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

    updateSelectedColumns($event:any) {
    }

    ngAfterViewInit() {
        this.focusOnInput();
    }

    view(evt:any) {
        this.router.navigate(['/identity/user-application-records/history', evt.data.referenceNo]);
    }

    search() {
        this.store.dispatch(findRecordUserApplicationsAction({
            filter: this.searchForm.controls['filter'].value,
            flowState: this.searchForm.controls['flowState'].value,
            fromDate: this.searchForm.controls['fromDate'].value,
            toDate: this.searchForm.controls['toDate'].value,

            page: 1,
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

    trackByFn(index:any, item: UserApplicationRecordSummary) {
        return item.id;
    };

    loadData($event: any) {
        const limit = LIMIT;
        const offset = +$event.first;
        const page = (offset / limit) + 1;
        this.store.dispatch(findRecordUserApplicationsAction({
            filter: this.searchForm.value.filter,
            flowState: this.searchForm.value.flowState,
            fromDate: this.searchForm.value.fromDate,
            toDate: this.searchForm.value.toDate,
            page: page,
        }));
    }

    ngOnDestroy() {
    }
}
