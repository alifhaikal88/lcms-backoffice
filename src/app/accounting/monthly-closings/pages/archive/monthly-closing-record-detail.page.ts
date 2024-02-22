import {select, Store} from '@ngrx/store';
import {FormBuilder} from '@angular/forms';
import {Location} from '@angular/common';
import {FlowState} from "@app/shared/models/flow-state.enum";
import {Observable} from "rxjs";
import {ChangeDetectorRef, Component, OnDestroy, OnInit} from "@angular/core";
import {ActivatedRoute, Router} from "@angular/router";
import {UntilDestroy, untilDestroyed} from "@ngneat/until-destroy";
import {MonthlyClosing} from "@app/shared/models/monthly-closing.model";
import {AppState} from "@app/core/core.state";
import {selectMonthlyClosing} from "@app/accounting/monthly-closings/store/monthly-closing.selector";
import {AccountingService} from "@app/services/accounting.service";
import {findMonthlyClosingByReferenceNoAction} from "@app/accounting/monthly-closings/store/monthly-closing.action";

@UntilDestroy()
@Component({
    selector: 'lcms-monthly-closing-record-detail',
    templateUrl: './monthly-closing-record-detail.page.html',
})
export class MonthlyClosingRecordDetailPage implements OnInit, OnDestroy {
    monthlyClosing: MonthlyClosing | null;
    monthlyClosing$!: Observable<MonthlyClosing>;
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
        this.monthlyClosing = null;

    }

    ngOnInit() {
        this.monthlyClosing$ = this.store.pipe(select(selectMonthlyClosing));

        this.route.params.pipe(untilDestroyed(this)).subscribe((params) => {
            const referenceNo = params['referenceNo'];
            this.store.dispatch(findMonthlyClosingByReferenceNoAction({referenceNo: referenceNo}));
        });

        this.monthlyClosing$.pipe(untilDestroyed(this)).subscribe(MonthlyClosing => {
            if (MonthlyClosing && MonthlyClosing.referenceNo) {
                this.monthlyClosing = MonthlyClosing;
            }
        });

    }

    printMonthlyClosing() {
        // this.store.dispatch(new DownloadReportAction({
        //     reportName: ReportConstants.PYN_0020,
        //     params: {
        //         P_VOUCHER_NO: this.MonthlyClosing.referenceNo + ','
        //     }
        // }));
    }

    get isQuery(): boolean {
        if (this.monthlyClosing)
            return this.monthlyClosing.flowState == FlowState.QUERIED;
        else
            return false;
    }

    printQueryDocument() {
        // this.store.dispatch(new DownloadQueryDocument(this.MonthlyClosing.referenceNo, 'MonthlyClosing'));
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
