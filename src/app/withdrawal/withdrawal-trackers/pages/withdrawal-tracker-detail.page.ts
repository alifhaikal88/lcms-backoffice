import {ActivatedRoute, Router} from '@angular/router';
import {UntilDestroy, untilDestroyed} from '@ngneat/until-destroy';
import {Observable} from 'rxjs';
import {select, Store} from '@ngrx/store';
import {Component, OnDestroy, OnInit} from '@angular/core';
import {ConfirmationService, MenuItem} from 'primeng/api';
import {WithdrawalTracker} from "@app/shared/models/withdrawal-tracker.model";
import {BusinessMonth} from "@app/shared/models/business-month.model";
import {FormBuilder, FormGroup, Validators} from "@angular/forms";
import {filter} from "rxjs/operators";
import {ContextMenu} from "primeng/contextmenu";
import {selectWithdrawalTracker} from "@app/withdrawal/withdrawal-trackers/store/withdrawal-tracker.selector";
import {selectBusinessMonths} from "@app/common/business-years/store/business-year.selector";
import {findWithdrawalTrackerByUuidAction} from "@app/withdrawal/withdrawal-trackers/store/withdrawal-tracker.action";
import {findHajjWithdrawalByReferenceNoAction} from "@app/withdrawal/hajj-withdrawals/store/hajj-withdrawal.action";

@UntilDestroy()
@Component({
    selector: 'lcms-withdrawal-tracker-detail-page',
    templateUrl: './withdrawal-tracker-detail.page.html',
})
export class WithdrawalTrackerDetailPage implements OnInit, OnDestroy {
    withdrawalTracker$: Observable<WithdrawalTracker>;
    withdrawalTracker!: WithdrawalTracker;
    businessMonths$: Observable<BusinessMonth[]>;
    editorForm: FormGroup;
    actionMenuItems!: MenuItem[];
    printMenuItems!: MenuItem[];
    withdrawalEvents = [];

    constructor(
        private store: Store<any>,
        public route: ActivatedRoute,
        public router: Router,
        private fb: FormBuilder,
        private confirmationService: ConfirmationService) {
        this.withdrawalTracker$ = this.store.pipe(select(selectWithdrawalTracker));
        this.businessMonths$ = this.store.pipe(select(selectBusinessMonths));

        this.editorForm = this.fb.group({
            voucherNo: [null, Validators.required],
        });
    }

    ngOnInit(): void {
        this.initializeActionMenu();
        this.initializePrintMenu();

        this.route.params.pipe(
            untilDestroyed(this))
            .subscribe((params) => {
                const uuid = params['uuid'];
                console.log(params);
                this.store.dispatch(findWithdrawalTrackerByUuidAction({uuid: uuid}));
            });

        this.withdrawalTracker$.pipe(
            untilDestroyed(this),
            filter(withdrawalTracker => withdrawalTracker.id != null))
            .subscribe(withdrawalTracker => {
                this.withdrawalTracker = withdrawalTracker;
                this.withdrawalEvents = [
                    {state: 'Requested', date: this.withdrawalTracker.requestedDate},
                    {state: 'Processing', date: this.withdrawalTracker.processingDate},
                    {state: 'Approved', date: this.withdrawalTracker.approvedDate},
                    {state: 'Submitted', date: this.withdrawalTracker.submittedDate},
                    {state: 'Paid', date: this.withdrawalTracker.paidDate},
                ]

                // meny=u
                this.initializeActionMenu();
                this.setupActionMenu();
            });
    }

    initializePrintMenu() {
        this.printMenuItems = [];
    }

    initializeActionMenu() {
        this.actionMenuItems = [];
    }

    setupActionMenu() {
    }

    onShowMenu(event: MouseEvent, contextMenu: ContextMenu): void {
        event.stopPropagation();
        event.preventDefault();
        if (contextMenu?.model?.length !== 0) {
            contextMenu.show(event);
        }
    }

    viewWithdrawal(month: BusinessMonth) {
        // this.router.navigate(['withdrawal/', month.code]);
    }

    back() {
        this.router.navigate(['withdrawal/withdrawal-trackers']);
    }

    ngOnDestroy(): void {
    }

}
