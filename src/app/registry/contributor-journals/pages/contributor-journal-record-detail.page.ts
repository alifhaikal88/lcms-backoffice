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
import {ReportConstants} from "@app/report/report.constants";
import {selectContributorJournal} from "@app/registry/contributor-journals/store/contributor-journal.selector";
import {MaintenanceService} from "@app/services/registry.service";
import {findContributorJournalByReferenceNoAction} from "@app/registry/contributor-journals/store/contributor-journal.action";

@UntilDestroy()
@Component({
    selector: 'fm-ContributorJournal-recipient-record-page',
    templateUrl: './contributor-journal-record-detail.page.html',
})
export class ContributorJournalRecordDetailPage implements OnInit, OnDestroy {

    ContributorJournal: ContributorJournal;
    ContributorJournal$: Observable<ContributorJournal>;
    totalAmount = 0;
    displayAboutDialog: boolean;
    displayEditorDialog: boolean;
    totalRecords: number;
    index: number;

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
                public maintenanceService: MaintenanceService,
                public cdr: ChangeDetectorRef,
                public location: Location) {
    }

    ngOnInit() {
        this.ContributorJournal$ = this.store.pipe(select(selectContributorJournal));

        this.route.params.pipe(untilDestroyed(this)).subscribe((params: { referenceNo: string }) => {
            this.store.dispatch(findContributorJournalByReferenceNoAction({referenceNo: params.referenceNo}));
        });

        this.ContributorJournal$.pipe(untilDestroyed(this)).subscribe(ContributorJournal => {
            if (ContributorJournal && ContributorJournal.referenceNo) {
                this.ContributorJournal = ContributorJournal;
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
        if (this.ContributorJournal)
            return this.ContributorJournal.flowState == FlowState.QUERIED;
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
