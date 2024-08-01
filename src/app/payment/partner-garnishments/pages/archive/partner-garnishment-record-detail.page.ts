import {select, Store} from '@ngrx/store';
import {FormBuilder} from '@angular/forms';
import {Location} from '@angular/common';
import {FlowState} from "@app/shared/models/flow-state.enum";
import {Observable} from "rxjs";
import {ChangeDetectorRef, Component, OnDestroy, OnInit} from "@angular/core";
import {ActivatedRoute, Router} from "@angular/router";
import {UntilDestroy, untilDestroyed} from "@ngneat/until-destroy";
import {PartnerGarnishment} from "@app/shared/models/partner-garnishment.model";
import {AppState} from "@app/core/core.state";
import {selectPartnerGarnishment} from "@app/payment/partner-garnishments/store/partner-garnishment.selector";
import {PaymentService} from "@app/services/payment.service";
import {
    findPartnerGarnishmentByReferenceNoAction
} from "@app/payment/partner-garnishments/store/partner-garnishment.action";

@UntilDestroy()
@Component({
    selector: 'lcms-partner-garnishment-record-detail',
    templateUrl: './partner-garnishment-record-detail.page.html',
})
export class PartnerGarnishmentRecordDetailPage implements OnInit, OnDestroy {

    partnerGarnishment: PartnerGarnishment | null;
    partnerGarnishment$!: Observable<PartnerGarnishment>;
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
        this.partnerGarnishment = null;

    }

    ngOnInit() {
        this.partnerGarnishment$ = this.store.pipe(select(selectPartnerGarnishment));

        this.route.params.pipe(untilDestroyed(this)).subscribe((params) => {
            const referenceNo = params['referenceNo'];
            this.store.dispatch(findPartnerGarnishmentByReferenceNoAction({referenceNo: referenceNo}));
        });

        this.partnerGarnishment$.pipe(untilDestroyed(this)).subscribe(payment => {
            if (payment && payment.referenceNo) {
                this.partnerGarnishment = payment;
            }
        });

    }

    printPartnerGarnishment() {
        // this.store.dispatch(new DownloadReportAction({
        //     reportName: ReportConstants.PYN_0020,
        //     params: {
        //         P_VOUCHER_NO: this.Partner-Garnishment.referenceNo + ','
        //     }
        // }));
    }

    get isQuery(): boolean {
        if (this.partnerGarnishment)
            return this.partnerGarnishment.flowState == FlowState.QUERIED;
        else
            return false;
    }

    printQueryDocument() {
        // this.store.dispatch(new DownloadQueryDocument(this.Partner-Garnishment.referenceNo, 'PartnerGarnishment'));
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
