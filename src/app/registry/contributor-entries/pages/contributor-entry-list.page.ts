import {Component, OnInit} from '@angular/core';
import {select, Store} from '@ngrx/store';
import {Observable} from 'rxjs';
import {BreadcrumbService} from '@app/services/breadcrumb.service';
import {ConfirmationService} from 'primeng/api';
import {Router} from '@angular/router';
import {selectContributorEntryResult} from '@app/claim/contributor-entries/state/contributor-entry.selector';
import {ContributorEntry, ContributorEntryResult} from '@app/shared/models/contributor-entry.model';
import {LIMIT} from "@app/app.constants";
import {FormBuilder, FormGroup} from "@angular/forms";
import {findPagedContributorEntriesAction} from "@app/claim/contributor-entries/state/contributor-entry.action";

@Component({
    selector: 'lcms-contributor-entry-list-page',
    templateUrl: './contributor-entry-list.page.html'
})
export class ContributorEntryListPage implements OnInit {
    contributorEntrys$: Observable<ContributorEntryResult>;
    selected: ContributorEntry;
    display = false;
    searchForm: FormGroup;
    breadcrumbs = [
        {label: 'Home'},
        {label: 'Data Management', routerLink: ['/data-management']},
        {
            label: 'Lejar Pelepasan',
            routerLink: ['/data-management/contributor-entries']
        }
    ];

    constructor(
        private store: Store<any>,
        private fb: FormBuilder,
        private breadcrumbService: BreadcrumbService,
        private confirmationService: ConfirmationService,
        private router: Router) {
        this.breadcrumbService.setItems(this.breadcrumbs);
        this.contributorEntrys$ = this.store.pipe(select(selectContributorEntryResult));

        this.searchForm = this.fb.group({
            filter: [''],
        });
    }

    ngOnInit(): void {
    }

    search() {
        this.store.dispatch(findPagedContributorEntriesAction({
            filter: this.searchForm.controls.filter.value,
            page: 1
        }));
    }

    reset() {
        this.store.dispatch(findPagedContributorEntriesAction({filter: '', page: 1}));
        this.searchForm.controls.filter.setValue('');
    }

    loadContributorEntrys($event: any) {
        const limit = LIMIT;
        const offset = +$event.first;
        const computedPage = (offset / limit) + 1;
        this.store.dispatch(findPagedContributorEntriesAction({
            filter: '',
            page: computedPage,
        }));
    }
}
