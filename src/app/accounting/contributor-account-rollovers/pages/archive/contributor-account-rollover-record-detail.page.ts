import {select, Store} from '@ngrx/store';
import {FormBuilder} from '@angular/forms';
import {Location} from '@angular/common';
import {FlowState} from "@app/shared/models/flow-state.enum";
import {Observable} from "rxjs";
import {ChangeDetectorRef, Component, OnDestroy, OnInit} from "@angular/core";
import {ActivatedRoute, Router} from "@angular/router";
import {UntilDestroy, untilDestroyed} from "@ngneat/until-destroy";
import {ContributorAccountRollover} from "@app/shared/models/contributor-account-rollover.model";
import {AppState} from "@app/core/core.state";
import {
    selectContributorAccountRollover
} from "@app/accounting/contributor-account-rollovers/store/contributor-account-rollover.selector";
import {AccountingService} from "@app/services/accounting.service";
import {
    findContributorAccountRolloverByReferenceNoAction
} from "@app/accounting/contributor-account-rollovers/store/contributor-account-rollover.action";

@UntilDestroy()
@Component({
    selector: 'lcms-contributor-account-rollover-record-detail',
    templateUrl: './contributor-account-rollover-record-detail.page.html',
})
export class ContributorAccountRolloverRecordDetailPage implements OnInit, OnDestroy {

    contributorAccountRollover: ContributorAccountRollover | null;
    contributorAccountRollover$!: Observable<ContributorAccountRollover>;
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
        this.contributorAccountRollover = null;

    }

    ngOnInit() {
        this.contributorAccountRollover$ = this.store.pipe(select(selectContributorAccountRollover));

        this.route.params.pipe(untilDestroyed(this)).subscribe((params) => {
            const referenceNo = params['referenceNo'];
            this.store.dispatch(findContributorAccountRolloverByReferenceNoAction({referenceNo: referenceNo}));
        });

        this.contributorAccountRollover$.pipe(untilDestroyed(this)).subscribe(ContributorAccountRollover => {
            if (ContributorAccountRollover && ContributorAccountRollover.referenceNo) {
                this.contributorAccountRollover = ContributorAccountRollover;
            }
        });

    }

    printContributorAccountRollover() {
        // this.store.dispatch(new DownloadReportAction({
        //     reportName: ReportConstants.PYN_0020,
        //     params: {
        //         P_VOUCHER_NO: this.ContributorAccountRollover.referenceNo + ','
        //     }
        // }));
    }

    get isQuery(): boolean {
        if (this.contributorAccountRollover)
            return this.contributorAccountRollover.flowState == FlowState.QUERIED;
        else
            return false;
    }

    printQueryDocument() {
        // this.store.dispatch(new DownloadQueryDocument(this.ContributorAccountRollover.referenceNo, 'ContributorAccountRollover'));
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
