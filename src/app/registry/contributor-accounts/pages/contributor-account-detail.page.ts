import {Component, OnDestroy, OnInit} from '@angular/core';
import {ActivatedRoute, Router} from '@angular/router';
import {UntilDestroy, untilDestroyed} from '@ngneat/until-destroy';
import {Observable} from 'rxjs';
import {select, Store} from '@ngrx/store';
import {FormBuilder, FormGroup} from '@angular/forms';
import {filter} from 'rxjs/operators';
import {ConfirmationService, MenuItem} from 'primeng/api';
import {ContributorAccount, Preeligibity} from "@app/shared/models/contributor-account.model";
import {ContributorAccountEntry} from "@app/shared/models/contributor-account-entry.model";
import {
    findContributionInstructionsAction,
    findContributorAccountByUuidAction,
    findCurrentContributorAccountEntriesAction,
    findWithdrawalsAction, reviseContributorAccountAction
} from "@app/registry/contributor-accounts/store/contributor-account.action";
import {
    selectContributionAccountMonthlyClosingBalances,
    selectContributionAccountYearlyClosingBalances, selectContributionInstructions,
    selectContributorAccount,
    selectCurrentContributorAccountEntries,
    selectWithdrawals,
    selectYearlyContributorAccountEntries
} from "@app/registry/contributor-accounts/store/contributor-account.selector";
import {
    ContributorAccountMonthlyClosingBalance
} from "@app/shared/models/contributor-account-monthly-closing-balance.model";
import {
    ContributorAccountYearlyClosingBalance
} from "@app/shared/models/contributor-account-yearly-closing-balance.model";
import {ContextMenu} from 'primeng/contextmenu';
import {Withdrawal} from "@app/shared/models/withdrawal.model";
import {ContributionInstruction} from "@app/shared/models/contribution-instruction.model";

@UntilDestroy()
@Component({
    selector: 'lcms-contributor-account-detail-page',
    templateUrl: './contributor-account-detail.page.html',
})
export class ContributorAccountDetailPage implements OnInit, OnDestroy {
    contributorAccount$: Observable<ContributorAccount>;
    contributorAccount!: ContributorAccount;
    contributionInstructions$: Observable<ContributionInstruction[]>;
    withdrawals$: Observable<Withdrawal[]>;
    currentContributorEntries$: Observable<ContributorAccountEntry[]>;
    yearlyContributorEntries$: Observable<ContributorAccountEntry[]>;
    contributorAccountMonthlyClosingBalances$: Observable<ContributorAccountMonthlyClosingBalance[]>;
    contributorAccountYearlyClosingBalances$: Observable<ContributorAccountYearlyClosingBalance[]>;
    preEligibilities: { type: string, eligibility: Preeligibity }[] = [];
    selectedYear: number = 2024;
    displayAuditDialog = false;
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
        this.contributionInstructions$ = this.store.pipe(select(selectContributionInstructions));
        this.withdrawals$ = this.store.pipe(select(selectWithdrawals));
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
                this.store.dispatch(findWithdrawalsAction(account));
                this.store.dispatch(findContributionInstructionsAction(account));
                this.store.dispatch(findCurrentContributorAccountEntriesAction(account));
                // this.store.dispatch(findYearlyContributorAccountEntriesAction({
                //     year: this.selectedYear,
                //     account: account
                // }));
                // this.store.dispatch(findContributorAccountMonthlyClosingBalancesAction(account));
                // this.store.dispatch(findContributorAccountYearlyClosingBalancesAction(account));

                this.preEligibilities = [
                    {type: 'Hajj Pre-Eligibility', eligibility: account.hajjWithdrawalPreeligibility},
                    {type: 'Education Pre-Eligibility', eligibility: account.educationWithdrawalPreeligibility},
                    {type: 'Housing Pre-Eligibility', eligibility: account.housingWithdrawalPreeligibility},
                    {type: 'Fifty Pre-Eligibility', eligibility: account.fiftyWithdrawalPreeligibility},
                    {type: 'Voluntary Pre-Eligibility', eligibility: account.voluntaryWithdrawalPreeligibility},
                ];
            });
    }

    initializePrintMenu() {
        this.printMenuItems = [];
    }

    initializeActionMenu() {
        this.actionMenuItems = [
            {
                id: 'viewAudit',
                label: 'View Audits',
                command: (e) => this.showAuditDialog()
            },
        ];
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

    showAuditDialog() {
        this.displayAuditDialog = true;
    }

    hideAuditDialog() {
        this.displayAuditDialog = false;
    }

    revise() {
        this.store.dispatch(reviseContributorAccountAction(this.contributorAccount));
    }

    back() {
        this.router.navigate(['registry/contributor-accounts']);
    }

    ngOnDestroy(): void {
    }
}
