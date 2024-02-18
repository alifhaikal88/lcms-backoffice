import {select, Store} from '@ngrx/store';
import {FormBuilder} from '@angular/forms';
import {Location} from '@angular/common';
import {FlowState} from "@app/shared/models/flow-state.enum";
import {toDate} from "@app/utils";
import {Observable} from "rxjs";
import {ChangeDetectorRef, Component, OnDestroy, OnInit} from "@angular/core";
import {ActivatedRoute, Router} from "@angular/router";
import {UntilDestroy, untilDestroyed} from "@ngneat/until-destroy";
import {UserApplication} from "@app/shared/models/user-application.model";
import {AppState} from "@app/core/core.state";
import {selectUserApplication} from "@app/identity/user-applications/store/user-application.selector";
import {IdentityService} from "@app/services/identity.service";
import {findUserApplicationByReferenceNoAction} from "@app/identity/user-applications/store/user-application.action";

@UntilDestroy()
@Component({
    selector: 'lcms-user-application-record-detail',
    templateUrl: './user-application-record-detail.page.html',
})
export class UserApplicationRecordDetailPage implements OnInit, OnDestroy {

    userApplication: UserApplication | null;
    userApplication$!: Observable<UserApplication>;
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
        this.userApplication = null;

    }

    ngOnInit() {
        this.userApplication$ = this.store.pipe(select(selectUserApplication));

        this.route.params.pipe(untilDestroyed(this)).subscribe((params) => {
            const referenceNo = params['referenceNo'];
            this.store.dispatch(findUserApplicationByReferenceNoAction({referenceNo: referenceNo}));
        });

        this.userApplication$.pipe(untilDestroyed(this)).subscribe(UserApplication => {
            if (UserApplication && UserApplication.referenceNo) {
                this.userApplication = UserApplication;
            }
        });

    }

    printUserApplication() {
        // this.store.dispatch(new DownloadReportAction({
        //     reportName: ReportConstants.PYN_0020,
        //     params: {
        //         P_VOUCHER_NO: this.UserApplication.referenceNo + ','
        //     }
        // }));
    }

    get isQuery(): boolean {
        if (this.userApplication)
            return this.userApplication.flowState == FlowState.QUERIED;
        else
            return false;
    }

    printQueryDocument() {
        // this.store.dispatch(new DownloadQueryDocument(this.UserApplication.referenceNo, 'UserApplication'));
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
