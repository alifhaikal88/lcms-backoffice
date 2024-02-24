import {ActivatedRoute, Router} from '@angular/router';
import {UntilDestroy, untilDestroyed} from '@ngneat/until-destroy';
import {Observable} from 'rxjs';
import {select, Store} from '@ngrx/store';
import {Component, OnDestroy, OnInit} from '@angular/core';
import {ConfirmationService, MenuItem} from 'primeng/api';
import {Contributor} from '@app/shared/models/contributor.model';
import {
    selectContributions,
    selectContributor,
    selectContributorAccounts, selectContributorAudits,
} from '@app/registry/contributors/state/contributor.selector';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {filter} from 'rxjs/operators';
import {ContextMenu} from 'primeng/contextmenu';
import {ContributorAccount} from "@app/shared/models/contributor-account.model";
import {ContributorAccountEntry} from "@app/shared/models/contributor-account-entry.model";
import {
    findContributorAccountByUuidAction,
    findCurrentContributorAccountEntriesAction
} from "@app/registry/contributor-accounts/state/contributor-account.action";
import {
    selectContributorAccount,
    selectContributorAccountResult, selectCurrentContributorAccountEntries
} from "@app/registry/contributor-accounts/state/contributor-account.selector";

@UntilDestroy()
@Component({
    selector: 'lcms-contributor-account-detail-page',
    templateUrl: './contributor-account-detail.page.html',
})
export class ContributorAccountDetailPage implements OnInit, OnDestroy {
    contributorAccount$: Observable<ContributorAccount>;
    contributorAccount!: ContributorAccount;
    currentContributorEntries$: Observable<ContributorAccountEntry[]>;
    totalDebit: number = 0;
    totalCredit: number = 0;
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
                this.store.dispatch(findContributorAccountByUuidAction({uuid: uuid}));
            });

        this.contributorAccount$.pipe(
            untilDestroyed(this),
            filter(account => account.uuid != null))
            .subscribe(account => {
                this.contributorAccount = account;
                this.store.dispatch(findCurrentContributorAccountEntriesAction(account));

                // menu
                this.initializeActionMenu();
                this.setupActionMenu();
            });

        this.currentContributorEntries$.subscribe(entries => {
            this.calculateTotals(entries || []);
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

    calculateTotals(entries: ContributorAccountEntry[]): void {
        this.totalDebit = entries.reduce((sum, item) => sum + (item.debit || 0), 0);
        this.totalCredit = entries.reduce((sum, item) => sum + (item.credit || 0), 0);
    }
    back() {
        this.router.navigate(['registry/contributor-accounts']);
    }

    ngOnDestroy(): void {
    }

}
