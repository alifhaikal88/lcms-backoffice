import {Component, OnInit} from '@angular/core';
import {select, Store} from '@ngrx/store';
import {Observable} from 'rxjs';
import {ConfirmationService} from 'primeng/api';
import {Router} from '@angular/router';
import {ContributorAccount, ContributorAccountResult} from '@app/shared/models/contributor-account.model';
import {
    findPagedContributorAccountsAction,
    removeContributorAccountAction,
    saveContributorAccountAction,
    updateContributorAccountAction
} from '@app/registry/contributor-accounts/state/contributor-account.action';
import {selectContributorAccountResult} from '@app/registry/contributor-accounts/state/contributor-account.selector';
import {LIMIT} from "@app/app.constants";
import {FormBuilder, FormGroup} from "@angular/forms";

@Component({
    selector: 'lcms-position-list-page',
    templateUrl: './contributor-account-list, page'
})
export class ContributorAccountListPage implements OnInit {
    contributorAccounts$: Observable<ContributorAccountResult>;
    selected: ContributorAccount | null = null;
    display: boolean = false;
    searchForm: FormGroup;

    constructor(
        private store: Store<any>,
        private fb: FormBuilder,
        private confirmationService: ConfirmationService,
        private router: Router) {
        this.contributorAccounts$ = this.store.pipe(select(selectContributorAccountResult));

        this.searchForm = this.fb.group({
            filter: [''],
        });
    }

    ngOnInit(): void {
    }

    search() {
        this.store.dispatch(findPagedContributorAccountsAction({filter: this.searchForm.controls['filter'].value, page: 1}));
    }

    reset() {
        this.store.dispatch(findPagedContributorAccountsAction({filter: '', page: 1}));
        this.searchForm.controls['filter'].setValue('');
    }

    loadContributorAccounts($event: any) {
        const limit = LIMIT;
        const offset = +$event.first;
        const computedPage = (offset / limit) + 1;
        this.store.dispatch(findPagedContributorAccountsAction({
            filter: this.searchForm.controls['filter'].value,
            page: computedPage,
        }));
    }

    show(): void {
        this.display = true;
    }

    hide(): void {
        this.display = false;
    }

    add() {
        this.selected = null;
        this.show();
    }

    update(contributorAccount: ContributorAccount) {
        this.selected = contributorAccount;
        this.show();
    }

    onSave(contributorAccount: ContributorAccount): void {
        this.confirmationService.confirm({
            message: 'Are you sure that you want to perform this action?',
            header: 'Save Contributor Account',
            accept: () => {
                this.store.dispatch(saveContributorAccountAction(contributorAccount));
            }
        });
    }

    onUpdate(contributorAccount: ContributorAccount): void {
        this.confirmationService.confirm({
            message: 'Are you sure that you want to perform this action?',
            header: 'Update Contributor Account',
            accept: () => {
                this.store.dispatch(updateContributorAccountAction(contributorAccount));
            }
        });
    }

    onDelete(contributorAccount: ContributorAccount): void {
        this.confirmationService.confirm({
            message: 'Are you sure that you want to perform this action?',
            header: 'Delete Contributor Account',
            accept: () => {
                this.store.dispatch(removeContributorAccountAction(contributorAccount));
            }
        });
    }

    view(contributorAccount: ContributorAccount) {
        this.router.navigate(['/registry/contributor-account', contributorAccount.code]);
    }
}
