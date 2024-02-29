import {select, Store} from '@ngrx/store';
import {FormBuilder} from '@angular/forms';
import {Location} from '@angular/common';
import {FlowState} from "@app/shared/models/flow-state.enum";
import {Observable} from "rxjs";
import {ChangeDetectorRef, Component, OnDestroy, OnInit} from "@angular/core";
import {ActivatedRoute, Router} from "@angular/router";
import {UntilDestroy, untilDestroyed} from "@ngneat/until-destroy";
import {YearlyClosing} from "@app/shared/models/yearly-closing.model";
import {AppState} from "@app/core/core.state";
import {selectYearlyClosing} from "@app/accounting/yearly-closings/store/yearly-closing.selector";
import {AccountingService} from "@app/services/accounting.service";
import {findYearlyClosingByReferenceNoAction} from "@app/accounting/yearly-closings/store/yearly-closing.action";

@UntilDestroy()
@Component({
    selector: 'lcms-yearly-closing-record-detail',
    templateUrl: './yearly-closing-record-detail.page.html',
})
export class YearlyClosingRecordDetailPage implements OnInit, OnDestroy {
    yearlyClosing: YearlyClosing | null;
    yearlyClosing$!: Observable<YearlyClosing>;
    totalAmount = 0;
    index= 0;
    displayAboutDialog: boolean = false;

    cols = [
        {field: 'account.accountNo', header: 'Akaun', style: {width: '10em'}},
        {field: 'account.identityNo', header: 'No Identiti', style: {width: '10em'}},
        {field: 'account.name', header: 'Nama', style: {width: '20em'}},
        {field: 'account.totalAmount', header: 'Jumlah', style: {width: '10em'}},
    ];

    constructor(public fb: FormBuilder,
                public route: ActivatedRoute,
                public store: Store<AppState>,
                public router: Router,
                public maintenanceService: AccountingService,
                public cdr: ChangeDetectorRef,
                public location: Location) {
        this.yearlyClosing = null;

    }

    ngOnInit() {
        this.yearlyClosing$ = this.store.pipe(select(selectYearlyClosing));

        this.route.params.pipe(untilDestroyed(this)).subscribe((params) => {
            const referenceNo = params['referenceNo'];
            this.store.dispatch(findYearlyClosingByReferenceNoAction({referenceNo: referenceNo}));
        });

        this.yearlyClosing$.pipe(untilDestroyed(this)).subscribe(YearlyClosing => {
            if (YearlyClosing && YearlyClosing.referenceNo) {
                this.yearlyClosing = YearlyClosing;
            }
        });

    }

    printYearlyClosing() {
        // this.store.dispatch(new DownloadReportAction({
        //     reportName: ReportConstants.PYN_0020,
        //     params: {
        //         P_VOUCHER_NO: this.YearlyClosing.referenceNo + ','
        //     }
        // }));
    }

    get isQuery(): boolean {
        if (this.yearlyClosing)
            return this.yearlyClosing.flowState == FlowState.QUERIED;
        else
            return false;
    }

    printQueryDocument() {
        // this.store.dispatch(new DownloadQueryDocument(this.YearlyClosing.referenceNo, 'YearlyClosing'));
    }


    showAboutDialog() {
        this.displayAboutDialog = true;
    }

    hideAboutDialog() {
        this.displayAboutDialog = false;
    }

    goBack() {
        this.location.back();
    }

    ngOnDestroy() {
    }
}
