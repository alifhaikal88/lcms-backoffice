import {select, Store} from '@ngrx/store';
import {FormBuilder} from '@angular/forms';
import {Location} from '@angular/common';
import {FlowState} from "@app/shared/models/flow-state.enum";
import {toDate} from "@app/utils";
import {Observable} from "rxjs";
import {ChangeDetectorRef, Component, OnDestroy, OnInit} from "@angular/core";
import {ActivatedRoute, Router} from "@angular/router";
import {UntilDestroy, untilDestroyed} from "@ngneat/until-destroy";
import {HajjWithdrawal} from "@app/shared/models/hajj-withdrawal.model";
import {AppState} from "@app/core/core.state";
import {selectHajjWithdrawal} from "@app/withdrawal/hajj-withdrawals/store/hajj-withdrawal.selector";
import {WithdrawalService} from "@app/services/withdrawal.service";
import {findHajjWithdrawalByReferenceNoAction} from "@app/withdrawal/hajj-withdrawals/store/hajj-withdrawal.action";

@UntilDestroy()
@Component({
    selector: 'lcms-hajj-withdrawal-record-detail',
    templateUrl: './hajj-withdrawal-record-detail.page.html',
})
export class HajjWithdrawalRecordDetailPage implements OnInit, OnDestroy {

    hajjWithdrawal: HajjWithdrawal | null;
    hajjWithdrawal$!: Observable<HajjWithdrawal>;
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
                public maintenanceService: WithdrawalService,
                public cdr: ChangeDetectorRef,
                public location: Location) {
        this.hajjWithdrawal = null;

    }

    ngOnInit() {
        this.hajjWithdrawal$ = this.store.pipe(select(selectHajjWithdrawal));

        this.route.params.pipe(untilDestroyed(this)).subscribe((params) => {
            const referenceNo = params['referenceNo'];
            this.store.dispatch(findHajjWithdrawalByReferenceNoAction({referenceNo: referenceNo}));
        });

        this.hajjWithdrawal$.pipe(untilDestroyed(this)).subscribe(HajjWithdrawal => {
            if (HajjWithdrawal && HajjWithdrawal.referenceNo) {
                this.hajjWithdrawal = HajjWithdrawal;
            }
        });

    }

    printHajjWithdrawal() {
        // this.store.dispatch(new DownloadReportAction({
        //     reportName: ReportConstants.PYN_0020,
        //     params: {
        //         P_VOUCHER_NO: this.HajjWithdrawal.referenceNo + ','
        //     }
        // }));
    }

    get isQuery(): boolean {
        if (this.hajjWithdrawal)
            return this.hajjWithdrawal.flowState == FlowState.QUERIED;
        else
            return false;
    }

    printQueryDocument() {
        // this.store.dispatch(new DownloadQueryDocument(this.HajjWithdrawal.referenceNo, 'HajjWithdrawal'));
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
