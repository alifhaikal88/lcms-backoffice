import {select, Store} from '@ngrx/store';
import {FormBuilder} from '@angular/forms';
import {Location} from '@angular/common';
import {FlowState} from "@app/shared/models/flow-state.enum";
import {Observable} from "rxjs";
import {ChangeDetectorRef, Component, OnDestroy, OnInit} from "@angular/core";
import {ActivatedRoute, Router} from "@angular/router";
import {UntilDestroy, untilDestroyed} from "@ngneat/until-destroy";
import {ContributionChannelProcessor} from "@app/shared/models/contribution-channel-processor.model";
import {AppState} from "@app/core/core.state";
import {DepositService} from "@app/services/deposit.service";
import {
    selectContributionChannelProcessor
} from "@app/deposit/contribution-channel-processors/store/contribution-channel-processor.selector";
import {
    findContributionChannelProcessorByUuidAction
} from "@app/deposit/contribution-channel-processors/store/contribution-channel-processor.action";

@UntilDestroy()
@Component({
    selector: 'lcms-contribution-channel-processor-record-detail',
    templateUrl: './contribution-channel-processor-record-detail.page.html',
})
export class ContributionChannelProcessorRecordDetailPage implements OnInit, OnDestroy {

    contributionChannelProcessor: ContributionChannelProcessor | null;
    contributionChannelProcessor$!: Observable<ContributionChannelProcessor>;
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
        this.contributionChannelProcessor = null;

    }

    ngOnInit() {
        this.contributionChannelProcessor$ = this.store.pipe(select(selectContributionChannelProcessor));

        this.route.params.pipe(untilDestroyed(this)).subscribe((params) => {
            const uuid = params['uuid'];
            this.store.dispatch(findContributionChannelProcessorByUuidAction({uuid: uuid}));
        });

        this.contributionChannelProcessor$.pipe(untilDestroyed(this)).subscribe(ContributionChannelProcessor => {
            if (ContributionChannelProcessor && ContributionChannelProcessor.uuid) {
                this.contributionChannelProcessor = ContributionChannelProcessor;
            }
        });

    }

    printContributionChannelProcessor() {
        // this.store.dispatch(new DownloadReportAction({
        //     reportName: ReportConstants.PYN_0020,
        //     params: {
        //         P_VOUCHER_NO: this.ContributionChannelProcessor.uuid + ','
        //     }
        // }));
    }

    get isQuery(): boolean {
        if (this.contributionChannelProcessor)
            return this.contributionChannelProcessor.flowState == FlowState.QUERIED;
        else
            return false;
    }

    printQueryDocument() {
        // this.store.dispatch(new DownloadQueryDocument(this.ContributionChannelProcessor.uuid, 'ContributionChannelProcessor'));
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
