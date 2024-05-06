import {select, Store} from '@ngrx/store';
import {FormBuilder} from '@angular/forms';
import {Location} from '@angular/common';
import {FlowState} from "@app/shared/models/flow-state.enum";
import {Observable} from "rxjs";
import {ChangeDetectorRef, Component, OnDestroy, OnInit} from "@angular/core";
import {ActivatedRoute, Router} from "@angular/router";
import {UntilDestroy, untilDestroyed} from "@ngneat/until-destroy";
import {UserTransferApplication} from "@app/shared/models/user-transfer-application.model";
import {AppState} from "@app/core/core.state";
import {
    selectUserTransferApplication
} from "@app/identity/user-transfer-applications/store/user-transfer-application.selector";
import {IdentityService} from "@app/services/identity.service";
import {
    findUserTransferApplicationByReferenceNoAction
} from "@app/identity/user-transfer-applications/store/user-transfer-application.action";

@UntilDestroy()
@Component({
    selector: 'lcms-user-transfer-application-record-detail',
    templateUrl: './user-transfer-application-record-detail.page.html',
})
export class UserTransferApplicationRecordDetailPage implements OnInit, OnDestroy {

    userTransferApplication: UserTransferApplication | null;
    userTransferApplication$!: Observable<UserTransferApplication>;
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
                public maintenanceService: IdentityService,
                public cdr: ChangeDetectorRef,
                public location: Location) {
        this.userTransferApplication = null;

    }

    ngOnInit() {
        this.userTransferApplication$ = this.store.pipe(select(selectUserTransferApplication));

        this.route.params.pipe(untilDestroyed(this)).subscribe((params) => {
            const referenceNo = params['referenceNo'];
            this.store.dispatch(findUserTransferApplicationByReferenceNoAction({referenceNo: referenceNo}));
        });

        this.userTransferApplication$.pipe(untilDestroyed(this)).subscribe(UserTransferApplication => {
            if (UserTransferApplication && UserTransferApplication.referenceNo) {
                this.userTransferApplication = UserTransferApplication;
            }
        });

    }

    printUserTransferApplication() {
        // this.store.dispatch(new DownloadReportAction({
        //     reportName: ReportConstants.PYN_0020,
        //     params: {
        //         P_VOUCHER_NO: this.UserTransferApplication.referenceNo + ','
        //     }
        // }));
    }

    get isQuery(): boolean {
        if (this.userTransferApplication)
            return this.userTransferApplication.flowState == FlowState.QUERIED;
        else
            return false;
    }

    printQueryDocument() {
        // this.store.dispatch(new DownloadQueryDocument(this.UserTransferApplication.referenceNo, 'UserTransferApplication'));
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
