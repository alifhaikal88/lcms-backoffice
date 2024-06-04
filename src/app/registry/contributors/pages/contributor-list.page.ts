import {Component, OnInit} from '@angular/core';
import {select, Store} from '@ngrx/store';
import {debounceTime, Observable} from 'rxjs';
import {LIMIT} from '@app/app.constants';
import {Router} from '@angular/router';
import {findPagedContributorsAction} from '@app/registry/contributors/store/contributor.action';
import {Contributor, ContributorResult} from '@app/shared/models/contributor.model';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {UntilDestroy} from '@ngneat/until-destroy';
import {ConfirmationService, MenuItem} from 'primeng/api';
import {selectContributorResult} from '@app/registry/contributors/store/contributor.selector';
import {ContributorStatus} from "@app/shared/models/contributor-status.enum";

@UntilDestroy()
@Component({
    selector: 'lcms-contributor-list-page',
    templateUrl: './contributor-list.page.html',
})
export class ContributorListPage implements OnInit {
    contributors$: Observable<ContributorResult>;
    searchForm: FormGroup;

    constructor(
        private store: Store<any>,
        public router: Router,
        private fb: FormBuilder,
        private confirmationService: ConfirmationService) {
        this.contributors$ = this.store.pipe(select(selectContributorResult));

        this.searchForm = this.fb.group({
            filter: [null],
            contributorStatus: [ContributorStatus.ACTIVE, Validators.required],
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

    loadContributors($event: any) {
        const limit = LIMIT;
        const offset = +$event.first;
        const currentPage = (offset / limit) + 1;

        this.store.dispatch(findPagedContributorsAction({
            filter: this.searchForm.controls['filter'].value ? this.searchForm.controls['filter'].value : '',
            contributorStatus: this.searchForm.controls['contributorStatus'].value,
            page: currentPage
        }));
    }

    search() {
        this.store.dispatch(findPagedContributorsAction({
            filter: this.searchForm.controls['filter'].value ? this.searchForm.controls['filter'].value : '',
            contributorStatus: this.searchForm.controls['contributorStatus'].value,
            page: 1
        }));
    }

    reset() {
        this.store.dispatch(findPagedContributorsAction({
            filter: this.searchForm.controls['filter'].value ? this.searchForm.controls['filter'].value : '',
            contributorStatus: this.searchForm.controls['contributorStatus'].value,
            page: 1
        }));
    }

    view(contributor: Contributor) {
        this.router.navigate(['/registry/contributors', contributor.uuid]);
    }

    onGlobalFilter(event: Event) {
        var filter = (event.target as HTMLInputElement).value;
    }
}
