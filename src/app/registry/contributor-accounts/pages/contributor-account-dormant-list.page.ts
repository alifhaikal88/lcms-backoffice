import {Component, OnInit} from '@angular/core';
import {select, Store} from '@ngrx/store';
import {debounceTime, Observable} from 'rxjs';
import {ConfirmationService} from 'primeng/api';
import {Router} from '@angular/router';
import {ContributorAccount, ContributorAccountResult} from '@app/shared/models/contributor-account.model';
import {
    findPagedDormantContributorAccountsAction,
} from '@app/registry/contributor-accounts/store/contributor-account.action';
import {
    selectDormantContributorAccountResult,
} from '@app/registry/contributor-accounts/store/contributor-account.selector';
import {LIMIT} from "@app/app.constants";
import {FormBuilder, FormGroup} from "@angular/forms";

@Component({
    selector: 'lcms-contributor-account-dormant-list-page',
    templateUrl: './contributor-account-dormant-list.page.html'
})
export class ContributorAccountDormantListPage implements OnInit {
    contributorAccounts$: Observable<ContributorAccountResult>;
    selected: ContributorAccount | null = null;
    searchForm: FormGroup;
    protected readonly LIMIT = LIMIT;
    limit: number = this.LIMIT;

    constructor(
        private store: Store<any>,
        private fb: FormBuilder,
        private confirmationService: ConfirmationService,
        private router: Router) {
        this.contributorAccounts$ = this.store.pipe(select(selectDormantContributorAccountResult));

        this.searchForm = this.fb.group({
            filter: [''],
        });
    }

    ngOnInit(): void {
        this.search();

        this.searchForm.valueChanges.pipe(
            debounceTime(300) // debounce for 300 ms
        ).subscribe(() => {
            if (this.searchForm.valid) {
                this.search();
            }
        });
    }

    search() {
        this.store.dispatch(findPagedDormantContributorAccountsAction({
            filter: this.searchForm.controls['filter'].value,
            limit: this.limit,
            page: 1
        }));
    }

    reset() {
        this.store.dispatch(findPagedDormantContributorAccountsAction({filter: '', limit: 10, page: 1}));
        this.searchForm.controls['filter'].setValue('');
    }

    loadContributorAccounts($event: any) {
        this.limit = $event.rows || 10;
        const offset = $event.first || 0;
        const computedPage = (offset / this.limit) + 1;
        this.store.dispatch(findPagedDormantContributorAccountsAction({
            filter: this.searchForm.controls['filter'].value,
            limit: this.limit,
            page: computedPage,
        }));
    }

    view(contributorAccount: ContributorAccount) {
        this.router.navigate(['/registry/contributor-accounts', contributorAccount.uuid]);
    }
}
