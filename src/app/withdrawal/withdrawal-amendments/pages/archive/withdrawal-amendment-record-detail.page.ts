import {select, Store} from '@ngrx/store';
import {FormBuilder} from '@angular/forms';
import {Location} from '@angular/common';
import {FlowState} from "@app/shared/models/flow-state.enum";
import {Observable} from "rxjs";
import {ChangeDetectorRef, Component, OnDestroy, OnInit} from "@angular/core";
import {ActivatedRoute, Router} from "@angular/router";
import {UntilDestroy, untilDestroyed} from "@ngneat/until-destroy";
import {WithdrawalAmendment} from "@app/shared/models/withdrawal-amendment.model";
import {AppState} from "@app/core/core.state";
import {selectWithdrawalAmendment} from "@app/withdrawal/withdrawal-amendments/store/withdrawal-amendment.selector";
import {WithdrawalService} from "@app/services/withdrawal.service";
import {
    findWithdrawalAmendmentByReferenceNoAction
} from "@app/withdrawal/withdrawal-amendments/store/withdrawal-amendment.action";

@UntilDestroy()
@Component({
    selector: 'lcms-withdrawal-amendment-record-detail',
    templateUrl: './withdrawal-amendment-record-detail.page.html',
})
export class WithdrawalAmendmentRecordDetailPage implements OnInit, OnDestroy {

    withdrawalAmendment: WithdrawalAmendment | null;
    withdrawalAmendment$!: Observable<WithdrawalAmendment>;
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
        this.withdrawalAmendment = null;

    }

    ngOnInit() {
        this.withdrawalAmendment$ = this.store.pipe(select(selectWithdrawalAmendment));

        this.route.params.pipe(untilDestroyed(this)).subscribe((params) => {
            const referenceNo = params['referenceNo'];
            this.store.dispatch(findWithdrawalAmendmentByReferenceNoAction({referenceNo: referenceNo}));
        });

        this.withdrawalAmendment$.pipe(untilDestroyed(this)).subscribe(WithdrawalAmendment => {
            if (WithdrawalAmendment && WithdrawalAmendment.referenceNo) {
                this.withdrawalAmendment = WithdrawalAmendment;
            }
        });

    }

    printWithdrawalAmendment() {
        // this.store.dispatch(new DownloadReportAction({
        //     reportName: ReportConstants.PYN_0020,
        //     params: {
        //         P_VOUCHER_NO: this.WithdrawalAmendment.referenceNo + ','
        //     }
        // }));
    }

    get isQuery(): boolean {
        if (this.withdrawalAmendment)
            return this.withdrawalAmendment.flowState == FlowState.QUERIED;
        else
            return false;
    }

    printQueryDocument() {
        // this.store.dispatch(new DownloadQueryDocument(this.WithdrawalAmendment.referenceNo, 'WithdrawalAmendment'));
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
