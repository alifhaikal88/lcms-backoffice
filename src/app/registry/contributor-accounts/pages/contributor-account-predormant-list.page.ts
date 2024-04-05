import {Component, OnInit} from '@angular/core';
import {select, Store} from '@ngrx/store';
import {Observable} from 'rxjs';
import {ConfirmationService} from 'primeng/api';
import {Router} from '@angular/router';
import {ContributorAccount, ContributorAccountResult} from '@app/shared/models/contributor-account.model';
import {
    findPagedContributorAccountsAction,
    findPredormantContributorAccountsAction,
} from '@app/registry/contributor-accounts/store/contributor-account.action';
import {
    selectContributorAccountResult,
    selectPredormantContributorAccounts
} from '@app/registry/contributor-accounts/store/contributor-account.selector';
import {LIMIT} from "@app/app.constants";
import {FormBuilder, FormGroup} from "@angular/forms";

@Component({
    selector: 'lcms-contributor-account-predormant-list-page',
    templateUrl: './contributor-account-predormant-list.page.html'
})
export class ContributorAccountPredormantListPage implements OnInit {
    contributorAccounts$: Observable<ContributorAccount[]>;
    selected: ContributorAccount | null = null;
    searchForm: FormGroup;

    constructor(
        private store: Store<any>,
        private fb: FormBuilder,
        private confirmationService: ConfirmationService,
        private router: Router) {
        this.contributorAccounts$ = this.store.pipe(select(selectPredormantContributorAccounts));

        this.searchForm = this.fb.group({
            filter: [''],
        });
    }

    ngOnInit(): void {
    }

    search() {
        this.store.dispatch(findPredormantContributorAccountsAction());
    }

    reset() {
        this.store.dispatch(findPredormantContributorAccountsAction());
        this.searchForm.controls['filter'].setValue('');
    }

    loadContributorAccounts($event: any) {
        const limit = LIMIT;
        const offset = +$event.first;
        const computedPage = (offset / limit) + 1;
        this.store.dispatch(findPredormantContributorAccountsAction());
    }

    view(contributorAccount: ContributorAccount) {
        this.router.navigate(['/registry/contributor-accounts', contributorAccount.uuid]);
    }
}
