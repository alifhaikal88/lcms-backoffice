import {Component, OnInit} from '@angular/core';
import {select, Store} from '@ngrx/store';
import {debounceTime, Observable} from 'rxjs';
import {LIMIT} from '@app/app.constants';
import {Router} from '@angular/router';
import {Partner, PartnerResult} from '@app/shared/models/partner.model';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {UntilDestroy} from '@ngneat/until-destroy';
import {ConfirmationService, MenuItem} from 'primeng/api';
import {selectPartnerResult} from "@app/payment/partners/store/partner.selector";
import {findPagedPartnersAction} from "@app/payment/partners/store/partner.action";

@UntilDestroy()
@Component({
    selector: 'lcms-partner-list-page',
    templateUrl: './partner-list.page.html',
})
export class PartnerListPage implements OnInit {
    partners$: Observable<PartnerResult>;
    menuItems: MenuItem[] = [];
    searchForm: FormGroup;

    constructor(
        private store: Store<any>,
        public router: Router,
        private fb: FormBuilder,
        private confirmationService: ConfirmationService) {
        this.partners$ = this.store.pipe(select(selectPartnerResult));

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

    loadPartners($event: any) {
        const limit = LIMIT;
        const offset = +$event.first;
        const currentPage = (offset / limit) + 1;

        this.store.dispatch(findPagedPartnersAction({
            filter: this.searchForm.controls['filter'].value ? this.searchForm.controls['filter'].value : '', limit: limit,
            page: currentPage
        }));
    }

    search() {
        this.store.dispatch(findPagedPartnersAction({
            filter: this.searchForm.controls['filter'].value ? this.searchForm.controls['filter'].value : '', limit:100,
            page: 1
        }));
    }

    reset() {
        this.store.dispatch(findPagedPartnersAction({
            filter: this.searchForm.controls['filter'].value ? this.searchForm.controls['filter'].value : '', limit:100,
            page: 1
        }));
    }

    view(partner: Partner) {
        this.router.navigate(['/payment/partners', partner.uuid]);
    }

    onGlobalFilter(event: Event) {
        var filter = (event.target as HTMLInputElement).value;
    }
}
