import {Component, OnInit} from '@angular/core';
import {select, Store} from '@ngrx/store';
import {debounceTime, Observable} from 'rxjs';
import {ConfirmationService} from 'primeng/api';
import {Router} from '@angular/router';
import {ContributorAccount} from '@app/shared/models/contributor-account.model';
import {LIMIT} from "@app/app.constants";
import {FormBuilder, FormGroup, Validators} from "@angular/forms";
import {
    selectContributorAccountCandidateResult
} from "@app/dividend/contributor-account-candidates/store/contributor-account-candidate.selector";
import {ContributorAccountCandidateResult} from "@app/shared/models/contributor-account-candidate.model";
import {
    findPagedContributorAccountCandidatesAction
} from "@app/dividend/contributor-account-candidates/store/contributor-account-candidate.action";

@Component({
    selector: 'lcms-contributor-account-candidate-list-page',
    templateUrl: './contributor-account-candidate-list.page.html'
})
export class ContributorAccountCandidateListPage implements OnInit {
    contributorAccountCandidates$: Observable<ContributorAccountCandidateResult>;
    selected: ContributorAccount | null = null;
    searchForm: FormGroup;

    constructor(
        private store: Store<any>,
        private fb: FormBuilder,
        private confirmationService: ConfirmationService,
        private router: Router) {
        this.contributorAccountCandidates$ = this.store.pipe(select(selectContributorAccountCandidateResult));

        this.searchForm = this.fb.group({
            year: [2023, Validators.required],
        });
    }

    ngOnInit(): void {
        this.search();
        console.log(this.searchForm.value);  // Initial log to see what the form starts with

        this.searchForm.valueChanges.pipe(
            debounceTime(300) // debounce for 300 ms
        ).subscribe(() => {
            console.log(this.searchForm.value);  // Logs form values on every change after debouncing
            if (this.searchForm.valid) {
                this.search();
            }
        });
    }

    search() {
        this.store.dispatch(findPagedContributorAccountCandidatesAction({
            year: this.searchForm.controls['year'].value,
            page: 1
        }));
    }

    reset() {
        this.store.dispatch(findPagedContributorAccountCandidatesAction({year: 2023, page: 1}));
        this.searchForm.controls['year'].setValue(2023);
    }

    loadContributorAccounts($event: any) {
        const limit = LIMIT;
        const offset = +$event.first;
        const computedPage = (offset / limit) + 1;
        this.store.dispatch(findPagedContributorAccountCandidatesAction({
            year: this.searchForm.controls['year'].value,
            page: computedPage,
        }));
    }
}
