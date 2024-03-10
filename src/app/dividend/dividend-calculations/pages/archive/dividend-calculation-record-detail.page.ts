import {select, Store} from '@ngrx/store';
import {FormBuilder} from '@angular/forms';
import {Location} from '@angular/common';
import {FlowState} from "@app/shared/models/flow-state.enum";
import {Observable} from "rxjs";
import {ChangeDetectorRef, Component, OnDestroy, OnInit} from "@angular/core";
import {ActivatedRoute, Router} from "@angular/router";
import {UntilDestroy, untilDestroyed} from "@ngneat/until-destroy";
import {DividendCalculation} from "@app/shared/models/dividend-calculation.model";
import {AppState} from "@app/core/core.state";
import {selectDividendCalculation} from "@app/dividend/dividend-calculations/store/dividend-calculation.selector";
import {DividendService} from "@app/services/dividend.service";
import {
    findDividendCalculationByReferenceNoAction
} from "@app/dividend/dividend-calculations/store/dividend-calculation.action";

@UntilDestroy()
@Component({
    selector: 'lcms-dividend-calculation-record-detail',
    templateUrl: './dividend-calculation-record-detail.page.html',
})
export class DividendCalculationRecordDetailPage implements OnInit, OnDestroy {
    dividendCalculation: DividendCalculation | null;
    dividendCalculation$!: Observable<DividendCalculation>;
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
                public maintenanceService: DividendService,
                public cdr: ChangeDetectorRef,
                public location: Location) {
        this.dividendCalculation = null;

    }

    ngOnInit() {
        this.dividendCalculation$ = this.store.pipe(select(selectDividendCalculation));

        this.route.params.pipe(untilDestroyed(this)).subscribe((params) => {
            const referenceNo = params['referenceNo'];
            this.store.dispatch(findDividendCalculationByReferenceNoAction({referenceNo: referenceNo}));
        });

        this.dividendCalculation$.pipe(untilDestroyed(this)).subscribe(DividendCalculation => {
            if (DividendCalculation && DividendCalculation.referenceNo) {
                this.dividendCalculation = DividendCalculation;
            }
        });

    }

    printDividendCalculation() {
        // this.store.dispatch(new DownloadReportAction({
        //     reportName: ReportConstants.PYN_0020,
        //     params: {
        //         P_VOUCHER_NO: this.DividendCalculation.referenceNo + ','
        //     }
        // }));
    }

    get isQuery(): boolean {
        if (this.dividendCalculation)
            return this.dividendCalculation.flowState == FlowState.QUERIED;
        else
            return false;
    }

    printQueryDocument() {
        // this.store.dispatch(new DownloadQueryDocument(this.DividendCalculation.referenceNo, 'DividendCalculation'));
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
