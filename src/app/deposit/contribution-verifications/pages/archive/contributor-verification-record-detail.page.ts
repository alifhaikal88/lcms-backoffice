import {select, Store} from '@ngrx/store';
import {FormBuilder} from '@angular/forms';
import {Location} from '@angular/common';
import {FlowState} from "@app/shared/models/flow-state.enum";
import {Observable} from "rxjs";
import {ChangeDetectorRef, Component, OnDestroy, OnInit} from "@angular/core";
import {ActivatedRoute, Router} from "@angular/router";
import {UntilDestroy, untilDestroyed} from "@ngneat/until-destroy";
import {ContributionVerification} from "@app/shared/models/contribution-verification.model";
import {AppState} from "@app/core/core.state";
import {DepositService} from "@app/services/deposit.service";
import {
    selectContributionVerification
} from "@app/deposit/contribution-verifications/store/contribution-verification.selector";
import {
    findContributionVerificationByReferenceNoAction
} from "@app/deposit/contribution-verifications/store/contribution-verification.action";

@UntilDestroy()
@Component({
    selector: 'lcms-contribution-verification-record-detail',
    templateUrl: './contributor-verification-record-detail.page.html',
})
export class ContributionVerificationRecordDetailPage implements OnInit, OnDestroy {

    contributionVerification: ContributionVerification | null;
    contributionVerification$!: Observable<ContributionVerification>;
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
                public maintenanceService: DepositService,
                public cdr: ChangeDetectorRef,
                public location: Location) {
        this.contributionVerification = null;

    }

    ngOnInit() {
        this.contributionVerification$ = this.store.pipe(select(selectContributionVerification));

        this.route.params.pipe(untilDestroyed(this)).subscribe((params) => {
            const referenceNo = params['referenceNo'];
            this.store.dispatch(findContributionVerificationByReferenceNoAction({referenceNo: referenceNo}));
        });

        this.contributionVerification$.pipe(untilDestroyed(this)).subscribe(ContributionVerification => {
            if (ContributionVerification && ContributionVerification.referenceNo) {
                this.contributionVerification = ContributionVerification;
            }
        });

    }

    printContributionVerification() {
        // this.store.dispatch(new DownloadReportAction({
        //     reportName: ReportConstants.PYN_0020,
        //     params: {
        //         P_VOUCHER_NO: this.ContributionVerification.referenceNo + ','
        //     }
        // }));
    }

    get isQuery(): boolean {
        if (this.contributionVerification)
            return this.contributionVerification.flowState == FlowState.QUERIED;
        else
            return false;
    }

    printQueryDocument() {
        // this.store.dispatch(new DownloadQueryDocument(this.ContributionVerification.referenceNo, 'ContributionVerification'));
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
