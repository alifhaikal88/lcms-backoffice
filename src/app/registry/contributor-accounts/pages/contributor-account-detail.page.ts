// import {ActivatedRoute, Router} from '@angular/router';
// import {UntilDestroy, untilDestroyed} from '@ngneat/until-destroy';
// import {Observable} from 'rxjs';
// import {select, Store} from '@ngrx/store';
// import {Component, OnDestroy, OnInit} from '@angular/core';
// import {ConfirmationService, MenuItem} from 'primeng/api';
// import {FormBuilder, FormGroup} from '@angular/forms';
// import {filter} from 'rxjs/operators';
// import {ContextMenu} from 'primeng/contextmenu';
// import {ContributorAccount} from "@app/shared/models/contributor-account.model";
// import {ContributorAccountEntry} from "@app/shared/models/contributor-account-entry.model";
// import {
//     findContributorAccountByUuidAction,
//     findContributorAccountMonthlyClosingBalancesAction,
//     findContributorAccountYearlyClosingBalancesAction,
//     findCurrentContributorAccountEntriesAction,
//     findYearlyContributorAccountEntriesAction
// } from "@app/registry/contributor-accounts/store/contributor-account.action";
// import {
//     selectContributionAccountMonthlyClosingBalances,
//     selectContributionAccountYearlyClosingBalances,
//     selectContributorAccount,
//     selectCurrentContributorAccountEntries,
//     selectYearlyContributorAccountEntries
// } from "@app/registry/contributor-accounts/store/contributor-account.selector";
// import {
//     ContributorAccountMonthlyClosingBalance
// } from "@app/shared/models/contributor-account-monthly-closing-balance.model";
// import {
//     ContributorAccountYearlyClosingBalance
// } from "@app/shared/models/contributor-account-yearly-closing-balance.model";
//
// @UntilDestroy()
// @Component({
//     selector: 'lcms-contributor-account-detail-page',
//     templateUrl: './contributor-account-detail.page.html',
// })
// export class ContributorAccountDetailPage implements OnInit, OnDestroy {
//     contributorAccount$: Observable<ContributorAccount>;
//     contributorAccount!: ContributorAccount;
//     currentContributorEntries$: Observable<ContributorAccountEntry[]>;
//     yearlyContributorEntries$: Observable<ContributorAccountEntry[]>;
//     contributorAccountMonthlyClosingBalances$: Observable<ContributorAccountMonthlyClosingBalance[]>;
//     contributorAccountYearlyClosingBalances$: Observable<ContributorAccountYearlyClosingBalance[]>;
//     selectedYear: number = 2024; // todo: default using date-fns
//     editorForm: FormGroup;
//     actionMenuItems!: MenuItem[];
//     printMenuItems!: MenuItem[];
//
//     constructor(
//         private store: Store<any>,
//         public route: ActivatedRoute,
//         public router: Router,
//         private fb: FormBuilder,
//         private confirmationService: ConfirmationService) {
//         this.contributorAccount$ = this.store.pipe(select(selectContributorAccount));
//         this.currentContributorEntries$ = this.store.pipe(select(selectCurrentContributorAccountEntries));
//         this.yearlyContributorEntries$ = this.store.pipe(select(selectYearlyContributorAccountEntries));
//         this.contributorAccountMonthlyClosingBalances$ = this.store.pipe(select(selectContributionAccountMonthlyClosingBalances));
//         this.contributorAccountYearlyClosingBalances$ = this.store.pipe(select(selectContributionAccountYearlyClosingBalances));
//     }
//
//     ngOnInit(): void {
//         this.initializeActionMenu();
//         this.initializePrintMenu();
//
//         this.route.params.pipe(
//             untilDestroyed(this))
//             .subscribe((params) => {
//                 const uuid = params['uuid'];
//                 this.store.dispatch(findContributorAccountByUuidAction({uuid: uuid}));
//             });
//
//         this.contributorAccount$.pipe(
//             untilDestroyed(this),
//             filter(account => account.id != null))
//             .subscribe(account => {
//                 this.contributorAccount = account;
//                 this.store.dispatch(findCurrentContributorAccountEntriesAction(account));
//                 this.store.dispatch(findYearlyContributorAccountEntriesAction({
//                     year: this.selectedYear,
//                     account: this.contributorAccount
//                 }));
//                 this.store.dispatch(findContributorAccountMonthlyClosingBalancesAction(account));
//                 this.store.dispatch(findContributorAccountYearlyClosingBalancesAction(account));
//
//                 // menu
//                 this.initializeActionMenu();
//                 this.setupActionMenu();
//             });
//     }
//
//     initializePrintMenu() {
//         this.printMenuItems = [];
//     }
//
//     initializeActionMenu() {
//         this.actionMenuItems = [];
//     }
//
//     setupActionMenu() {
//     }
//
//     onShowMenu(event: MouseEvent, contextMenu: ContextMenu): void {
//         event.stopPropagation();
//         event.preventDefault();
//         if (contextMenu?.model?.length !== 0) {
//             contextMenu.show(event);
//         }
//     }
//
//     back() {
//         this.router.navigate(['registry/contributor-accounts']);
//     }
//
//     ngOnDestroy(): void {
//     }
// }


import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { Observable } from 'rxjs';
import { select, Store } from '@ngrx/store';
import { FormBuilder, FormGroup } from '@angular/forms';
import { filter } from 'rxjs/operators';
import { ConfirmationService, MenuItem } from 'primeng/api';
import { ContributorAccount } from "@app/shared/models/contributor-account.model";
import { ContributorAccountEntry } from "@app/shared/models/contributor-account-entry.model";
import {
    findContributorAccountByUuidAction,
    findContributorAccountMonthlyClosingBalancesAction,
    findContributorAccountYearlyClosingBalancesAction,
    findCurrentContributorAccountEntriesAction,
    findYearlyContributorAccountEntriesAction
} from "@app/registry/contributor-accounts/store/contributor-account.action";
import {
    selectContributionAccountMonthlyClosingBalances,
    selectContributionAccountYearlyClosingBalances,
    selectContributorAccount,
    selectCurrentContributorAccountEntries,
    selectYearlyContributorAccountEntries
} from "@app/registry/contributor-accounts/store/contributor-account.selector";
import {
    ContributorAccountMonthlyClosingBalance
} from "@app/shared/models/contributor-account-monthly-closing-balance.model";
import {
    ContributorAccountYearlyClosingBalance
} from "@app/shared/models/contributor-account-yearly-closing-balance.model";
import { ContextMenu } from 'primeng/contextmenu';

@UntilDestroy()
@Component({
    selector: 'lcms-contributor-account-detail-page',
    templateUrl: './contributor-account-detail.page.html',
})
export class ContributorAccountDetailPage implements OnInit, OnDestroy {
    contributorAccount$: Observable<ContributorAccount>;
    contributorAccount!: ContributorAccount;
    currentContributorEntries$: Observable<ContributorAccountEntry[]>;
    yearlyContributorEntries$: Observable<ContributorAccountEntry[]>;
    contributorAccountMonthlyClosingBalances$: Observable<ContributorAccountMonthlyClosingBalance[]>;
    contributorAccountYearlyClosingBalances$: Observable<ContributorAccountYearlyClosingBalance[]>;
    preEligibilities: { type: string, isEligible: boolean }[] = [];
    selectedYear: number = 2024;
    editorForm: FormGroup;
    actionMenuItems!: MenuItem[];
    printMenuItems!: MenuItem[];

    constructor(
        private store: Store<any>,
        public route: ActivatedRoute,
        public router: Router,
        private fb: FormBuilder,
        private confirmationService: ConfirmationService) {
        this.contributorAccount$ = this.store.pipe(select(selectContributorAccount));
        this.currentContributorEntries$ = this.store.pipe(select(selectCurrentContributorAccountEntries));
        this.yearlyContributorEntries$ = this.store.pipe(select(selectYearlyContributorAccountEntries));
        this.contributorAccountMonthlyClosingBalances$ = this.store.pipe(select(selectContributionAccountMonthlyClosingBalances));
        this.contributorAccountYearlyClosingBalances$ = this.store.pipe(select(selectContributionAccountYearlyClosingBalances));
    }

    ngOnInit(): void {
        this.initializeActionMenu();
        this.initializePrintMenu();

        this.route.params.pipe(
            untilDestroyed(this))
            .subscribe((params) => {
                const uuid = params['uuid'];
                this.store.dispatch(findContributorAccountByUuidAction({uuid: uuid}));
            });

        this.contributorAccount$.pipe(
            untilDestroyed(this),
            filter(account => account.id != null))
            .subscribe(account => {
                this.contributorAccount = account;
                this.store.dispatch(findCurrentContributorAccountEntriesAction(account));
                this.store.dispatch(findYearlyContributorAccountEntriesAction({
                    year: this.selectedYear,
                    account: this.contributorAccount
                }));
                this.store.dispatch(findContributorAccountMonthlyClosingBalancesAction(account));
                this.store.dispatch(findContributorAccountYearlyClosingBalancesAction(account));

                this.preEligibilities = [
                    { type: 'Hajj Pre-Eligibility', isEligible: account.hajjWithdrawalPreeligibility },
                    { type: 'Education Pre-Eligibility', isEligible: account.educationWithdrawalPreeligibility },
                    { type: 'Housing Pre-Eligibility', isEligible: account.housingWithdrawalPreeligibility },
                    { type: 'Fifty Pre-Eligibility', isEligible: account.fiftyWithdrawalPreeligibility },
                    { type: 'Voluntary Pre-Eligibility', isEligible: account.voluntaryWithdrawalPreeligibility },
                ];

                // menu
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

    back() {
        this.router.navigate(['registry/contributor-accounts']);
    }

    ngOnDestroy(): void {
    }
}
