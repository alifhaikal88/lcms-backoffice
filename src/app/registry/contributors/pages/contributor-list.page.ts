import {Component, OnInit} from '@angular/core';
import {select, Store} from '@ngrx/store';
import {Observable} from 'rxjs';
import {LIMIT} from '@app/app.constants';
import {Router} from '@angular/router';
import {BreadcrumbService} from '@app/services/breadcrumb.service';
import {
    findPagedContributorsAction
} from '@app/registry/contributors/state/contributor.action';
import {Contributor, ContributorResult} from '@app/shared/models/contributor.model';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {UntilDestroy} from '@ngneat/until-destroy';
import {ConfirmationService} from 'primeng/api';
import {
    selectContributorResult
} from '@app/registry/contributors/state/contributor.selector';

@UntilDestroy()
@Component({
    selector: 'lcms-contributor-list-page',
    templateUrl: './contributor-list.page.html'
})
export class ContributorListPage implements OnInit {
    contributors$: Observable<ContributorResult>;
    searchForm: FormGroup;
    breadcrumbs = [
        {label: 'Home'},
        {label: 'Registry', routerLink: ['/registry']},
        {
            label: 'Contributor',
            routerLink: ['/registry/contributor/contributors']
        }
    ];

    constructor(
        private store: Store<any>,
        public router: Router,
        private fb: FormBuilder,
        private confirmationService: ConfirmationService,
        private breadcrumbService: BreadcrumbService) {
        this.breadcrumbService.setItems(this.breadcrumbs);
        this.contributors$ = this.store.pipe(select(selectContributorResult));

        this.searchForm = this.fb.group({
            keyword: [null, Validators.required],
            year: [null, Validators.required],
        });
    }

    ngOnInit(): void {
    }

    loadContributors($event: any) {
        const limit = LIMIT;
        const offset = +$event.first;
        const currentPage = (offset / limit) + 1;

        this.store.dispatch(findPagedContributorsAction({
            filter: this.searchForm.controls['keyword'].value ? this.searchForm.controls['keyword'].value : '',
            page: currentPage
        }));
    }

    search() {
        this.store.dispatch(findPagedContributorsAction({
            filter: this.searchForm.controls['keyword'].value ? this.searchForm.controls['keyword'].value : '',
            page: 1
        }));
    }

    reset() {
        this.store.dispatch(findPagedContributorsAction({
            filter: this.searchForm.controls['keyword'].value ? this.searchForm.controls['keyword'].value : '',
            page: 1
        }));
    }

    view(contributor: Contributor) {
        this.router.navigate(['/registry/contributors', contributor.uuid]);
    }
}
