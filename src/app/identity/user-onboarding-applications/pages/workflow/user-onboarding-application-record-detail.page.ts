import {select, Store} from '@ngrx/store';
import {FormBuilder} from '@angular/forms';
import {Location} from '@angular/common';
import {FlowState} from "@app/shared/models/flow-state.enum";
import {Observable} from "rxjs";
import {ChangeDetectorRef, Component, OnDestroy, OnInit} from "@angular/core";
import {ActivatedRoute, Router} from "@angular/router";
import {UntilDestroy, untilDestroyed} from "@ngneat/until-destroy";
import {UserOnboardingApplication} from "@app/shared/models/user-onboarding-application.model";
import {AppState} from "@app/core/core.state";
import {
    selectUserOnboardingApplication
} from "@app/identity/user-onboarding-applications/store/user-onboarding-application.selector";
import {IdentityService} from "@app/services/identity.service";
import {
    findUserOnboardingApplicationByReferenceNoAction
} from "@app/identity/user-onboarding-applications/store/user-onboarding-application.action";

@UntilDestroy()
@Component({
    selector: 'lcms-user-onboarding-application-record-detail',
    templateUrl: './user-onboarding-application-record-detail.page.html',
})
export class UserOnboardingApplicationRecordDetailPage implements OnInit, OnDestroy {

    userOnboardingApplication: UserOnboardingApplication | null;
    userOnboardingApplication$!: Observable<UserOnboardingApplication>;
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
        this.userOnboardingApplication = null;

    }

    ngOnInit() {
        this.userOnboardingApplication$ = this.store.pipe(select(selectUserOnboardingApplication));

        this.route.params.pipe(untilDestroyed(this)).subscribe((params) => {
            const referenceNo = params['referenceNo'];
            this.store.dispatch(findUserOnboardingApplicationByReferenceNoAction({referenceNo: referenceNo}));
        });

        this.userOnboardingApplication$.pipe(untilDestroyed(this)).subscribe(UserOnboardingApplication => {
            if (UserOnboardingApplication && UserOnboardingApplication.referenceNo) {
                this.userOnboardingApplication = UserOnboardingApplication;
            }
        });

    }

    printUserOnboardingApplication() {
        // this.store.dispatch(new DownloadReportAction({
        //     reportName: ReportConstants.PYN_0020,
        //     params: {
        //         P_VOUCHER_NO: this.UserOnboardingApplication.referenceNo + ','
        //     }
        // }));
    }

    get isQuery(): boolean {
        if (this.userOnboardingApplication)
            return this.userOnboardingApplication.flowState == FlowState.QUERIED;
        else
            return false;
    }

    printQueryDocument() {
        // this.store.dispatch(new DownloadQueryDocument(this.UserOnboardingApplication.referenceNo, 'UserOnboardingApplication'));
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
