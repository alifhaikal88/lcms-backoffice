import {select, Store} from '@ngrx/store';
import {FormBuilder} from '@angular/forms';
import {Location} from '@angular/common';
import {FlowState} from "@app/shared/models/flow-state.enum";
import {toDate} from "@app/utils";
import {Observable} from "rxjs";
import {ChangeDetectorRef, Component, OnDestroy, OnInit} from "@angular/core";
import {ActivatedRoute, Router} from "@angular/router";
import {UntilDestroy, untilDestroyed} from "@ngneat/until-destroy";
import {ContributorJournal} from "@app/shared/models/contributor-journal.model";
import {AppState} from "@app/core/core.state";
import {selectContributorJournal} from "@app/registry/contributor-journals/store/contributor-journal.selector";
import {RegistryService} from "@app/services/registry.service";
import {findContributorJournalByReferenceNoAction} from "@app/registry/contributor-journals/store/contributor-journal.action";

@UntilDestroy()
@Component({
    selector: 'lcms-contributor-journal-record-detail',
    templateUrl: './contributor-journal-record-detail.page.html',
})
export class ContributorJournalRecordDetailPage implements OnInit, OnDestroy {

    contributorJournal: ContributorJournal | null;
    contributorJournal$!: Observable<ContributorJournal>;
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
                public maintenanceService: RegistryService,
                public cdr: ChangeDetectorRef,
                public location: Location) {
        this.contributorJournal = null;

    }

    ngOnInit() {
        this.contributorJournal$ = this.store.pipe(select(selectContributorJournal));

        this.route.params.pipe(untilDestroyed(this)).subscribe((params) => {
            const referenceNo = params['referenceNo'];
            this.store.dispatch(findContributorJournalByReferenceNoAction({referenceNo: referenceNo}));
        });

        this.contributorJournal$.pipe(untilDestroyed(this)).subscribe(ContributorJournal => {
            if (ContributorJournal && ContributorJournal.referenceNo) {
                this.contributorJournal = ContributorJournal;
            }
        });

    }

    printContributorJournal() {
        // this.store.dispatch(new DownloadReportAction({
        //     reportName: ReportConstants.PYN_0020,
        //     params: {
        //         P_VOUCHER_NO: this.ContributorJournal.referenceNo + ','
        //     }
        // }));
    }

    get isQuery(): boolean {
        if (this.contributorJournal)
            return this.contributorJournal.flowState == FlowState.QUERIED;
        else
            return false;
    }

    printQueryDocument() {
        // this.store.dispatch(new DownloadQueryDocument(this.ContributorJournal.referenceNo, 'ContributorJournal'));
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
