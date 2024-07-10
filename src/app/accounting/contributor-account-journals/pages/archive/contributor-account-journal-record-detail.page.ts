import {select, Store} from '@ngrx/store';
import {FormBuilder} from '@angular/forms';
import {Location} from '@angular/common';
import {FlowState} from "@app/shared/models/flow-state.enum";
import {Observable} from "rxjs";
import {ChangeDetectorRef, Component, OnDestroy, OnInit} from "@angular/core";
import {ActivatedRoute, Router} from "@angular/router";
import {UntilDestroy, untilDestroyed} from "@ngneat/until-destroy";
import {ContributorAccountJournal} from "@app/shared/models/contributor-account-journal.model";
import {AppState} from "@app/core/core.state";
import {
    selectContributorAccountJournal
} from "@app/accounting/contributor-account-journals/store/contributor-account-journal.selector";
import {AccountingService} from "@app/services/accounting.service";
import {
    findContributorAccountJournalByReferenceNoAction
} from "@app/accounting/contributor-account-journals/store/contributor-account-journal.action";

@UntilDestroy()
@Component({
    selector: 'lcms-contributor-account-journal-record-detail',
    templateUrl: './contributor-account-journal-record-detail.page.html',
})
export class ContributorAccountJournalRecordDetailPage implements OnInit, OnDestroy {

    contributorAccountJournal: ContributorAccountJournal | null;
    contributorAccountJournal$!: Observable<ContributorAccountJournal>;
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
        this.contributorAccountJournal = null;

    }

    ngOnInit() {
        this.contributorAccountJournal$ = this.store.pipe(select(selectContributorAccountJournal));

        this.route.params.pipe(untilDestroyed(this)).subscribe((params) => {
            const referenceNo = params['referenceNo'];
            this.store.dispatch(findContributorAccountJournalByReferenceNoAction({referenceNo: referenceNo}));
        });

        this.contributorAccountJournal$.pipe(untilDestroyed(this)).subscribe(ContributorAccountJournal => {
            if (ContributorAccountJournal && ContributorAccountJournal.referenceNo) {
                this.contributorAccountJournal = ContributorAccountJournal;
            }
        });

    }

    printContributorAccountJournal() {
        // this.store.dispatch(new DownloadReportAction({
        //     reportName: ReportConstants.PYN_0020,
        //     params: {
        //         P_VOUCHER_NO: this.ContributorAccountJournal.referenceNo + ','
        //     }
        // }));
    }

    get isQuery(): boolean {
        if (this.contributorAccountJournal)
            return this.contributorAccountJournal.flowState == FlowState.QUERIED;
        else
            return false;
    }

    printQueryDocument() {
        // this.store.dispatch(new DownloadQueryDocument(this.ContributorAccountJournal.referenceNo, 'ContributorAccountJournal'));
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
