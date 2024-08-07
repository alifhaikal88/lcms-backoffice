import {Component, OnInit} from '@angular/core';
import {select, Store} from '@ngrx/store';
import {debounceTime, Observable} from 'rxjs';
import {LIMIT} from '@app/app.constants';
import {Router} from '@angular/router';
import {findPagedContributionsAction} from '@app/deposit/contributions/store/contribution.action';
import {Contribution, ContributionResult} from '@app/shared/models/contribution.model';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {UntilDestroy} from '@ngneat/until-destroy';
import {ConfirmationService, MenuItem} from 'primeng/api';
import {selectContributionResult} from '@app/deposit/contributions/store/contribution.selector';

@UntilDestroy()
@Component({
    selector: 'lcms-contribution-list-page',
    templateUrl: './contribution-list.page.html',
})
export class ContributionListPage implements OnInit {
    contributions$: Observable<ContributionResult>;
    menuItems: MenuItem[] = [];
    searchForm: FormGroup;

    constructor(
        private store: Store<any>,
        public router: Router,
        private fb: FormBuilder,
        private confirmationService: ConfirmationService) {
        this.contributions$ = this.store.pipe(select(selectContributionResult));

        this.searchForm = this.fb.group({
            filter: [null, Validators.required],
            year: [null, Validators.required],
        });
    }

    ngOnInit(): void {
        this.menuItems = [
            {label: 'Remove', icon: 'pi pi-fw pi-ban', command: () => this.doSomething()},
            {label: 'Delete', icon: 'pi pi-fw pi-trash', command: () => this.doSomething()},
        ];
    }

    doSomething(): void {

    }

    loadContributions($event: any) {
        const limit = LIMIT;
        const offset = +$event.first;
        const currentPage = (offset / limit) + 1;

        this.store.dispatch(findPagedContributionsAction({
            filter: this.searchForm.controls['filter'].value ? this.searchForm.controls['filter'].value : '',
            limit: limit,
            page: currentPage
        }));
    }

    search() {
        this.store.dispatch(findPagedContributionsAction({
            filter: this.searchForm.controls['filter'].value ? this.searchForm.controls['filter'].value : '',
            limit: 100,
            page: 1
        }));
    }

    reset() {
        this.store.dispatch(findPagedContributionsAction({
            filter: this.searchForm.controls['filter'].value ? this.searchForm.controls['filter'].value : '',
            limit: 100,
            page: 1
        }));
    }

    view(contribution: Contribution) {
        this.router.navigate(['/deposit/contributions', contribution.id]);
    }

    onGlobalFilter(event: Event) {
        var filter = (event.target as HTMLInputElement).value;
    }
}
