import {Component, OnInit} from '@angular/core';
import {select, Store} from '@ngrx/store';
import {Observable} from 'rxjs';
import {BreadcrumbService} from '@app/services/breadcrumb.service';
import {ConfirmationService} from 'primeng/api';
import {Router} from '@angular/router';
import {CountryCode, CountryCodeResult} from '@app/shared/models/country-code.model';
import {
    findPagedCountryCodesAction,
    removeCountryCodeAction,
    saveCountryCodeAction,
    updateCountryCodeAction
} from '@app/common/country-codes/state/country-code.action';
import {selectCountryCodeResult} from '@app/common/country-codes/state/country-code.selector';
import {LIMIT} from "@app/app.constants";
import {FormBuilder, FormGroup} from "@angular/forms";

@Component({
    selector: 'lcms-country-list-page',
    templateUrl: './country-code-list.page.html'
})
export class CountryCodeListPage implements OnInit {
    countryCodes$: Observable<CountryCodeResult>;
    selected: CountryCode | null = null;
    display: boolean = false;
    searchForm: FormGroup;
    breadcrumbs = [
        {label: 'Home'},
        {label: 'Data Management', routerLink: ['/data-management']},
        {
            label: 'Country Codes',
            routerLink: ['/data-management/country-codes']
        }
    ];

    constructor(
        private store: Store<any>,
        private fb: FormBuilder,
        private breadcrumbService: BreadcrumbService,
        private confirmationService: ConfirmationService,
        private router: Router) {
        this.breadcrumbService.setItems(this.breadcrumbs);
        this.countryCodes$ = this.store.pipe(select(selectCountryCodeResult));

        this.searchForm = this.fb.group({
            filter: [''],
        });
    }

    ngOnInit(): void {
    }

    search() {
        this.store.dispatch(findPagedCountryCodesAction({filter: this.searchForm.controls['filter'].value, page: 1}));
    }

    reset() {
        this.store.dispatch(findPagedCountryCodesAction({filter: '', page: 1}));
        this.searchForm.controls['filter'].setValue('');
    }

    loadCountryCodes($event: any) {
        const limit = LIMIT;
        const offset = +$event.first;
        const computedPage = (offset / limit) + 1;
        this.store.dispatch(findPagedCountryCodesAction({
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

    update(countryCode: CountryCode) {
        this.selected = countryCode;
        this.show();
    }

    onSave(countryCode: CountryCode): void {
        this.confirmationService.confirm({
            message: 'Are you sure that you want to perform this action?',
            header: 'Save Country Code',
            accept: () => {
                this.store.dispatch(saveCountryCodeAction(countryCode));
            }
        });
    }

    onUpdate(countryCode: CountryCode): void {
        this.confirmationService.confirm({
            message: 'Are you sure that you want to perform this action?',
            header: 'Update Country Code',
            accept: () => {
                this.store.dispatch(updateCountryCodeAction(countryCode));
            }
        });
    }

    onDelete(countryCode: CountryCode): void {
        this.confirmationService.confirm({
            message: 'Are you sure that you want to perform this action?',
            header: 'Delete Country Code',
            accept: () => {
                this.store.dispatch(removeCountryCodeAction(countryCode));
            }
        });
    }

    view(countryCode: CountryCode) {
        this.router.navigate(['/common/country-code', countryCode.code]);
    }
}
