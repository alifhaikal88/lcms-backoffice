import {select, Store} from '@ngrx/store';
import {FormBuilder} from '@angular/forms';
import {Location} from '@angular/common';
import {FlowState} from "@app/shared/models/flow-state.enum";
import {Observable} from "rxjs";
import {ChangeDetectorRef, Component, OnDestroy, OnInit} from "@angular/core";
import {ActivatedRoute, Router} from "@angular/router";
import {UntilDestroy, untilDestroyed} from "@ngneat/until-destroy";
import {Referral} from "@app/shared/models/referral.model";
import {AppState} from "@app/core/core.state";
import {selectReferral} from "@app/payment/referrals/store/referral.selector";
import {PaymentService} from "@app/services/payment.service";
import {
    findReferralByReferenceNoAction
} from "@app/payment/referrals/store/referral.action";

@UntilDestroy()
@Component({
    selector: 'lcms-referral-record-detail',
    templateUrl: './referral-record-detail.page.html',
})
export class ReferralRecordDetailPage implements OnInit, OnDestroy {

    referral: Referral | null;
    referral$!: Observable<Referral>;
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
                public maintenanceService: PaymentService,
                public cdr: ChangeDetectorRef,
                public location: Location) {
        this.referral = null;

    }

    ngOnInit() {
        this.referral$ = this.store.pipe(select(selectReferral));

        this.route.params.pipe(untilDestroyed(this)).subscribe((params) => {
            const referenceNo = params['referenceNo'];
            this.store.dispatch(findReferralByReferenceNoAction({referenceNo: referenceNo}));
        });

        this.referral$.pipe(untilDestroyed(this)).subscribe(Referral => {
            if (Referral && Referral.referenceNo) {
                this.referral = Referral;
            }
        });

    }

    printReferral() {
        // this.store.dispatch(new DownloadReportAction({
        //     reportName: ReportConstants.PYN_0020,
        //     params: {
        //         P_VOUCHER_NO: this.Referral.referenceNo + ','
        //     }
        // }));
    }

    get isQuery(): boolean {
        if (this.referral)
            return this.referral.flowState == FlowState.QUERIED;
        else
            return false;
    }

    printQueryDocument() {
        // this.store.dispatch(new DownloadQueryDocument(this.Referral.referenceNo, 'Referral'));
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
