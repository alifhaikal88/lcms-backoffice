import {select, Store} from '@ngrx/store';
import {FormBuilder} from '@angular/forms';
import {Location} from '@angular/common';
import {FlowState} from "@app/shared/models/flow-state.enum";
import {Observable} from "rxjs";
import {ChangeDetectorRef, Component, OnDestroy, OnInit} from "@angular/core";
import {ActivatedRoute, Router} from "@angular/router";
import {UntilDestroy, untilDestroyed} from "@ngneat/until-destroy";
import {GazetteDeclaration} from "@app/shared/models/gazette-declaration.model";
import {AppState} from "@app/core/core.state";
import {selectGazetteDeclaration} from "@app/accounting/gazette-declarations/store/gazette-declaration.selector";
import {AccountingService} from "@app/services/accounting.service";
import {
    findGazetteDeclarationByReferenceNoAction
} from "@app/accounting/gazette-declarations/store/gazette-declaration.action";

@UntilDestroy()
@Component({
    selector: 'lcms-gazette-declaration-record-detail',
    templateUrl: './gazette-declaration-record-detail.page.html',
})
export class GazetteDeclarationRecordDetailPage implements OnInit, OnDestroy {

    gazetteDeclaration: GazetteDeclaration | null;
    gazetteDeclaration$!: Observable<GazetteDeclaration>;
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
        this.gazetteDeclaration = null;

    }

    ngOnInit() {
        this.gazetteDeclaration$ = this.store.pipe(select(selectGazetteDeclaration));

        this.route.params.pipe(untilDestroyed(this)).subscribe((params) => {
            const referenceNo = params['referenceNo'];
            this.store.dispatch(findGazetteDeclarationByReferenceNoAction({referenceNo: referenceNo}));
        });

        this.gazetteDeclaration$.pipe(untilDestroyed(this)).subscribe(payment => {
            if (payment && payment.referenceNo) {
                this.gazetteDeclaration = payment;
            }
        });

    }

    printGazetteDeclaration() {
        // this.store.dispatch(new DownloadReportAction({
        //     reportName: ReportConstants.PYN_0020,
        //     params: {
        //         P_VOUCHER_NO: this.Partner-Payment.referenceNo + ','
        //     }
        // }));
    }

    get isQuery(): boolean {
        if (this.gazetteDeclaration)
            return this.gazetteDeclaration.flowState == FlowState.QUERIED;
        else
            return false;
    }

    printQueryDocument() {
        // this.store.dispatch(new DownloadQueryDocument(this.Partner-Payment.referenceNo, 'GazetteDeclaration'));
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
