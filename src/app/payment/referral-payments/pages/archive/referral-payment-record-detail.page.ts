import {select, Store} from '@ngrx/store';
import {FormBuilder} from '@angular/forms';
import {Location} from '@angular/common';
import {FlowState} from "@app/shared/models/flow-state.enum";
import {Observable} from "rxjs";
import {ChangeDetectorRef, Component, OnDestroy, OnInit} from "@angular/core";
import {ActivatedRoute, Router} from "@angular/router";
import {UntilDestroy, untilDestroyed} from "@ngneat/until-destroy";
import {ReferralPayment} from "@app/shared/models/referral-payment.model";
import {AppState} from "@app/core/core.state";
import {selectReferralPayment} from "@app/payment/referral-payments/store/referral-payment.selector";
import {PaymentService} from "@app/services/payment.service";
import {findReferralPaymentByReferenceNoAction} from "@app/payment/referral-payments/store/referral-payment.action";

@UntilDestroy()
@Component({
    selector: 'lcms-referral-payment-record-detail',
    templateUrl: './referral-payment-record-detail.page.html',
})
export class ReferralPaymentRecordDetailPage implements OnInit, OnDestroy {

    referralPayment: ReferralPayment | null;
    referralPayment$!: Observable<ReferralPayment>;
    totalAmount = 0;
    index = 0;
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
                public maintenanceService: PaymentService,
                public cdr: ChangeDetectorRef,
                public location: Location) {
        this.referralPayment = null;

    }

    ngOnInit() {
        this.referralPayment$ = this.store.pipe(select(selectReferralPayment));

        this.route.params.pipe(untilDestroyed(this)).subscribe((params) => {
            const referenceNo = params['referenceNo'];
            this.store.dispatch(findReferralPaymentByReferenceNoAction({referenceNo: referenceNo}));
        });

        this.referralPayment$.pipe(untilDestroyed(this)).subscribe(payment => {
            if (payment && payment.referenceNo) {
                this.referralPayment = payment;
            }
        });

    }

    printReferralPayment() {
        // this.store.dispatch(new DownloadReportAction({
        //     reportName: ReportConstants.PYN_0020,
        //     params: {
        //         P_VOUCHER_NO: this.Referral-Payment.referenceNo + ','
        //     }
        // }));
    }

    get isQuery(): boolean {
        if (this.referralPayment)
            return this.referralPayment.flowState == FlowState.QUERIED;
        else
            return false;
    }

    printQueryDocument() {
        // this.store.dispatch(new DownloadQueryDocument(this.Referral-Payment.referenceNo, 'ReferralPayment'));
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
