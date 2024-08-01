import {Component, OnInit} from '@angular/core';
import {select, Store} from '@ngrx/store';
import {debounceTime, Observable} from 'rxjs';
import {ConfirmationService} from 'primeng/api';
import {Router} from '@angular/router';
import {ContributorAccount, ContributorAccountResult} from '@app/shared/models/contributor-account.model';
import {findPagedContributorAccountsAction,} from '@app/registry/contributor-accounts/store/contributor-account.action';
import {selectContributorAccountResult} from '@app/registry/contributor-accounts/store/contributor-account.selector';
import {LIMIT} from "@app/app.constants";
import {FormBuilder, FormGroup, Validators} from "@angular/forms";
import {ContributorAccountStatus} from "@app/shared/models/contributor-account-status.enum";

@Component({
    selector: 'lcms-contributor-account-list-page',
    templateUrl: './contributor-account-list.page.html'
})
export class ContributorAccountListPage implements OnInit {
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
        this.contributorAccounts$ = this.store.pipe(select(selectContributorAccountResult));

        this.searchForm = this.fb.group({
            filter: [''],
            accountStatus: [ContributorAccountStatus.OPENED, Validators.required]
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
        this.store.dispatch(findPagedContributorAccountsAction({
            filter: this.searchForm.controls['filter'].value,
            accountStatus: this.searchForm.controls['accountStatus'].value,
            limit: this.limit,
            page: 1
        }));
    }

    reset() {
        this.searchForm.controls['filter'].setValue('');
        this.searchForm.controls['accountStatus'].setValue(ContributorAccountStatus.OPENED);
    }

    loadContributorAccounts($event: any) {
        this.limit = +$event.rows || 10;
        const offset = +$event.first || 0;
        const computedPage = (offset / this.limit) + 1;
        this.store.dispatch(findPagedContributorAccountsAction({
            filter: this.searchForm.controls['filter'].value,
            accountStatus: this.searchForm.controls['accountStatus'].value,
            limit: this.limit,
            page: computedPage,
        }));
    }

    view(contributorAccount: ContributorAccount) {
        this.router.navigate(['/registry/contributor-accounts', contributorAccount.uuid]);
    }
}
