import {select, Store} from '@ngrx/store';
import {FormBuilder} from '@angular/forms';
import {Location} from '@angular/common';
import {FlowState} from "@app/shared/models/flow-state.enum";
import {Observable} from "rxjs";
import {ChangeDetectorRef, Component, OnDestroy, OnInit} from "@angular/core";
import {ActivatedRoute, Router} from "@angular/router";
import {UntilDestroy, untilDestroyed} from "@ngneat/until-destroy";
import {WithdrawalCancellation} from "@app/shared/models/withdrawal-cancellation.model";
import {AppState} from "@app/core/core.state";
import {
    selectWithdrawalCancellation
} from "@app/withdrawal/withdrawal-cancellations/store/withdrawal-cancellation.selector";
import {WithdrawalService} from "@app/services/withdrawal.service";
import {
    findWithdrawalCancellationByReferenceNoAction
} from "@app/withdrawal/withdrawal-cancellations/store/withdrawal-cancellation.action";

@UntilDestroy()
@Component({
    selector: 'lcms-withdrawal-cancellation-record-detail',
    templateUrl: './withdrawal-cancellation-record-detail.page.html',
})
export class WithdrawalCancellationRecordDetailPage implements OnInit, OnDestroy {

    withdrawalCancellation: WithdrawalCancellation | null;
    withdrawalCancellation$!: Observable<WithdrawalCancellation>;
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
        this.withdrawalCancellation = null;

    }

    ngOnInit() {
        this.withdrawalCancellation$ = this.store.pipe(select(selectWithdrawalCancellation));

        this.route.params.pipe(untilDestroyed(this)).subscribe((params) => {
            const referenceNo = params['referenceNo'];
            this.store.dispatch(findWithdrawalCancellationByReferenceNoAction({referenceNo: referenceNo}));
        });

        this.withdrawalCancellation$.pipe(untilDestroyed(this)).subscribe(WithdrawalCancellation => {
            if (WithdrawalCancellation && WithdrawalCancellation.referenceNo) {
                this.withdrawalCancellation = WithdrawalCancellation;
            }
        });

    }

    printWithdrawalCancellation() {
        // this.store.dispatch(new DownloadReportAction({
        //     reportName: ReportConstants.PYN_0020,
        //     params: {
        //         P_VOUCHER_NO: this.WithdrawalCancellation.referenceNo + ','
        //     }
        // }));
    }

    get isQuery(): boolean {
        if (this.withdrawalCancellation)
            return this.withdrawalCancellation.flowState == FlowState.QUERIED;
        else
            return false;
    }

    printQueryDocument() {
        // this.store.dispatch(new DownloadQueryDocument(this.WithdrawalCancellation.referenceNo, 'WithdrawalCancellation'));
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
