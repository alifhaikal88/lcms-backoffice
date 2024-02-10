import {select, Store} from '@ngrx/store';
import {FormBuilder} from '@angular/forms';
import {Location} from '@angular/common';
import {FlowState} from "@app/shared/models/flow-state.enum";
import {toDate} from "@app/utils";
import {Observable} from "rxjs";
import {ChangeDetectorRef, Component, OnDestroy, OnInit} from "@angular/core";
import {ActivatedRoute, Router} from "@angular/router";
import {UntilDestroy, untilDestroyed} from "@ngneat/until-destroy";
import {ContributionRevision} from "@app/shared/models/contribution-revision.model";
import {AppState} from "@app/core/core.state";
import {selectContributionRevision} from "@app/registry/contribution-revisions/store/contribution-revision.selector";
import {RegistryService} from "@app/services/registry.service";
import {findContributionRevisionByReferenceNoAction} from "@app/registry/contribution-revisions/store/contribution-revision.action";

@UntilDestroy()
@Component({
    selector: 'lcms-contribution-revision-record-detail',
    templateUrl: './contribution-revision-record-detail.page.html',
})
export class ContributionRevisionRecordDetailPage implements OnInit, OnDestroy {

    contributionRevision: ContributionRevision | null;
    contributionRevision$!: Observable<ContributionRevision>;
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
        this.contributionRevision = null;

    }

    ngOnInit() {
        this.contributionRevision$ = this.store.pipe(select(selectContributionRevision));

        this.route.params.pipe(untilDestroyed(this)).subscribe((params) => {
            const referenceNo = params['referenceNo'];
            this.store.dispatch(findContributionRevisionByReferenceNoAction({referenceNo: referenceNo}));
        });

        this.contributionRevision$.pipe(untilDestroyed(this)).subscribe(ContributionRevision => {
            if (ContributionRevision && ContributionRevision.referenceNo) {
                this.contributionRevision = ContributionRevision;
            }
        });

    }

    printContributionRevision() {
        // this.store.dispatch(new DownloadReportAction({
        //     reportName: ReportConstants.PYN_0020,
        //     params: {
        //         P_VOUCHER_NO: this.ContributionRevision.referenceNo + ','
        //     }
        // }));
    }

    get isQuery(): boolean {
        if (this.contributionRevision)
            return this.contributionRevision.flowState == FlowState.QUERIED;
        else
            return false;
    }

    printQueryDocument() {
        // this.store.dispatch(new DownloadQueryDocument(this.ContributionRevision.referenceNo, 'ContributionRevision'));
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
