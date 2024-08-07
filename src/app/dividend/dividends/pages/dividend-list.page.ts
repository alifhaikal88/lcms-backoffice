import {Component, OnInit} from '@angular/core';
import {select, Store} from '@ngrx/store';
import {debounceTime, Observable} from 'rxjs';
import {LIMIT} from '@app/app.constants';
import {Router} from '@angular/router';
import {findPagedDividendsAction} from '@app/dividend/dividends/store/dividend.action';
import {Dividend, DividendResult} from '@app/shared/models/dividend.model';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {UntilDestroy} from '@ngneat/until-destroy';
import {ConfirmationService, MenuItem} from 'primeng/api';
import {selectDividendResult} from '@app/dividend/dividends/store/dividend.selector';

@UntilDestroy()
@Component({
    selector: 'lcms-dividend-list-page',
    templateUrl: './dividend-list.page.html',
})
export class DividendListPage implements OnInit {
    dividends$: Observable<DividendResult>;
    menuItems: MenuItem[] = [];
    searchForm: FormGroup;

    constructor(
        private store: Store<any>,
        public router: Router,
        private fb: FormBuilder,
        private confirmationService: ConfirmationService) {
        this.dividends$ = this.store.pipe(select(selectDividendResult));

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

    loadDividends($event: any) {
        const limit = LIMIT;
        const offset = +$event.first;
        const currentPage = (offset / limit) + 1;

        this.store.dispatch(findPagedDividendsAction({
            filter: this.searchForm.controls['filter'].value ? this.searchForm.controls['filter'].value : '',
            page: currentPage
        }));
    }

    search() {
        this.store.dispatch(findPagedDividendsAction({
            filter: this.searchForm.controls['filter'].value ? this.searchForm.controls['filter'].value : '',
            page: 1
        }));
    }

    reset() {
        this.store.dispatch(findPagedDividendsAction({
            filter: this.searchForm.controls['filter'].value ? this.searchForm.controls['filter'].value : '',
            page: 1
        }));
    }

    view(dividend: Dividend) {
        this.router.navigate(['/dividend/dividends', dividend.id]);
    }

    onGlobalFilter(event: Event) {
        var filter = (event.target as HTMLInputElement).value;
    }
}
