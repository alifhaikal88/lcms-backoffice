import {Component, OnInit} from '@angular/core';
import {select, Store} from '@ngrx/store';
import {debounceTime, Observable} from 'rxjs';
import {LIMIT} from '@app/app.constants';
import {Router} from '@angular/router';
import {Contributor, ContributorResult} from '@app/shared/models/contributor.model';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {UntilDestroy} from '@ngneat/until-destroy';
import {ConfirmationService, MenuItem} from 'primeng/api';
import {selectContributorResult} from "@app/frontdesk/registry/store/registry.selector";
import {findPagedContributorsAction} from "@app/frontdesk/registry/store/registry.action";

@UntilDestroy()
@Component({
    selector: 'lcms-frontdesk-contributor-list-page',
    templateUrl: './contributor-list.page.html',
})
export class ContributorListPage implements OnInit {
    contributors$: Observable<ContributorResult>;
    menuItems: MenuItem[] = [];
    searchForm: FormGroup;

    constructor(
        private store: Store<any>,
        public router: Router,
        private fb: FormBuilder,
        private confirmationService: ConfirmationService) {
        this.contributors$ = this.store.pipe(select(selectContributorResult));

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

    loadContributors($event: any) {
        const limit = LIMIT;
        const offset = +$event.first;
        const currentPage = (offset / limit) + 1;

        this.store.dispatch(findPagedContributorsAction({
            filter: this.searchForm.controls['filter'].value ? this.searchForm.controls['filter'].value : '',
            limit: limit,
            page: currentPage
        }));
    }

    search() {
        this.store.dispatch(findPagedContributorsAction({
            filter: this.searchForm.controls['filter'].value ? this.searchForm.controls['filter'].value : '',
            limit: 100,
            page: 1
        }));
    }

    reset() {
        this.store.dispatch(findPagedContributorsAction({
            filter: this.searchForm.controls['filter'].value ? this.searchForm.controls['filter'].value : '',
            limit: 100,
            page: 1
        }));
    }

    view(contributor: Contributor) {
        this.router.navigate(['/frontdesk/contributors', contributor.uuid]);
    }

    onGlobalFilter(event: Event) {
        var filter = (event.target as HTMLInputElement).value;
    }
}
