import {select, Store} from '@ngrx/store';
import {FormBuilder} from '@angular/forms';
import {Location} from '@angular/common';
import {FlowState} from "@app/shared/models/flow-state.enum";
import {Observable} from "rxjs";
import {ChangeDetectorRef, Component, OnDestroy, OnInit} from "@angular/core";
import {ActivatedRoute, Router} from "@angular/router";
import {UntilDestroy, untilDestroyed} from "@ngneat/until-destroy";
import {DividendSimulation} from "@app/shared/models/dividend-simulation.model";
import {AppState} from "@app/core/core.state";
import {selectDividendSimulation} from "@app/dividend/dividend-simulations/store/dividend-simulation.selector";
import {DividendService} from "@app/services/dividend.service";
import {findDividendSimulationByReferenceNoAction} from "@app/dividend/dividend-simulations/store/dividend-simulation.action";

@UntilDestroy()
@Component({
    selector: 'lcms-dividend-simulation-record-detail',
    templateUrl: './dividend-simulation-record-detail.page.html',
})
export class DividendSimulationRecordDetailPage implements OnInit, OnDestroy {
    dividendSimulation: DividendSimulation | null;
    dividendSimulation$!: Observable<DividendSimulation>;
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
        this.dividendSimulation = null;

    }

    ngOnInit() {
        this.dividendSimulation$ = this.store.pipe(select(selectDividendSimulation));

        this.route.params.pipe(untilDestroyed(this)).subscribe((params) => {
            const referenceNo = params['referenceNo'];
            this.store.dispatch(findDividendSimulationByReferenceNoAction({referenceNo: referenceNo}));
        });

        this.dividendSimulation$.pipe(untilDestroyed(this)).subscribe(DividendSimulation => {
            if (DividendSimulation && DividendSimulation.referenceNo) {
                this.dividendSimulation = DividendSimulation;
            }
        });

    }

    printDividendSimulation() {
        // this.store.dispatch(new DownloadReportAction({
        //     reportName: ReportConstants.PYN_0020,
        //     params: {
        //         P_VOUCHER_NO: this.DividendSimulation.referenceNo + ','
        //     }
        // }));
    }

    get isQuery(): boolean {
        if (this.dividendSimulation)
            return this.dividendSimulation.flowState == FlowState.QUERIED;
        else
            return false;
    }

    printQueryDocument() {
        // this.store.dispatch(new DownloadQueryDocument(this.DividendSimulation.referenceNo, 'DividendSimulation'));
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
