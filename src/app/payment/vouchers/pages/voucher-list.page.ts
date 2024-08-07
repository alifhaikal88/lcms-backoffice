import {Component, OnInit} from '@angular/core';
import {select, Store} from '@ngrx/store';
import {debounceTime, Observable} from 'rxjs';
import {LIMIT} from '@app/app.constants';
import {Router} from '@angular/router';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {UntilDestroy} from '@ngneat/until-destroy';
import {ConfirmationService, MenuItem} from 'primeng/api';
import {Voucher, VoucherResult} from "@app/shared/models/voucher.model";
import {selectVoucherResult} from "@app/payment/vouchers/store/voucher.selector";
import {findPagedVouchersAction} from "@app/payment/vouchers/store/voucher.action";
import {VoucherStatus} from "@app/shared/models/voucher-status.enum";

@UntilDestroy()
@Component({
    selector: 'lcms-voucher-list-page',
    templateUrl: './voucher-list.page.html',
})
export class VoucherListPage implements OnInit {
    vouchers$: Observable<VoucherResult>;
    menuItems: MenuItem[] = [];
    searchForm: FormGroup;
    displayDrafterDialog: boolean = false;

    constructor(
        private store: Store<any>,
        public router: Router,
        private fb: FormBuilder,
        private confirmationService: ConfirmationService) {
        this.vouchers$ = this.store.pipe(select(selectVoucherResult));

        this.searchForm = this.fb.group({
            filter: [null, Validators.required],
            voucherStatus: [VoucherStatus.PAID, Validators.required],
        });
    }

    ngOnInit(): void {
        this.menuItems = [
            {label: 'Remove', icon: 'pi pi-fw pi-ban', command: () => this.doSomething()},
            {label: 'Delete', icon: 'pi pi-fw pi-trash', command: () => this.doSomething()},
        ];
        this.store.dispatch(findPagedVouchersAction({
            filter: this.searchForm.controls['filter'].value ? this.searchForm.controls['filter'].value : '', limit:100,
            page: 1
        }));
    }

    doSomething(): void {

    }

    loadVouchers($event: any) {
        const limit = LIMIT;
        const offset = +$event.first;
        const currentPage = (offset / limit) + 1;

        this.store.dispatch(findPagedVouchersAction({
            filter: this.searchForm.controls['filter'].value ? this.searchForm.controls['filter'].value : '', limit: limit,
            page: currentPage
        }));
    }

    search() {
        this.store.dispatch(findPagedVouchersAction({
            filter: this.searchForm.controls['filter'].value ? this.searchForm.controls['filter'].value : '',
            limit:100,
            page: 1
        }));
    }

    reset() {
        this.store.dispatch(findPagedVouchersAction({
            filter: this.searchForm.controls['filter'].value ? this.searchForm.controls['filter'].value : '',
            limit:100,
            page: 1
        }));
    }

    view(voucher: Voucher) {
        this.router.navigate(['/payment/vouchers', voucher.uuid]);
    }

    onGlobalFilter(event: Event) {
        var filter = (event.target as HTMLInputElement).value;
    }
}
