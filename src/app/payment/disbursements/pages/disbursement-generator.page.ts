import {Component, OnInit} from '@angular/core';
import {select, Store} from '@ngrx/store';
import {Observable} from 'rxjs';
import {Router} from '@angular/router';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {UntilDestroy} from '@ngneat/until-destroy';
import {ConfirmationService, MenuItem} from 'primeng/api';
import {selectUndisbursedVouchers} from "@app/payment/disbursements/store/disbursement.selector";
import {
    findUndisbursedVouchersAction,
    generateDisbursementAction
} from "@app/payment/disbursements/store/disbursement.action";
import {PaymentMethod} from "@app/shared/models/payment-method.enum";
import {VoucherType} from "@app/shared/models/voucher-type.enum";
import {Voucher} from "@app/shared/models/voucher.model";
import {take} from "rxjs/operators";
import {toastErrorWithSummaryAction} from "@app/shared/store/toast.action";
import {PaymentBudget} from "@app/shared/models/payment-budget.model";
import {selectTodayPaymentBudget} from "@app/payment/payment-budgets/store/payment-budget.selector";
import {findTodayPaymentBudgetAction} from "@app/payment/payment-budgets/store/payment-budget.action";

@UntilDestroy()
@Component({
    selector: 'lcms-disbursement-generator-page',
    templateUrl: './disbursement-generator.page.html',
})
export class DisbursementGeneratorPage implements OnInit {
    undisbursedVouchers$: Observable<Voucher[]>;
    todayPaymentBudget$: Observable<PaymentBudget>;
    vouchers: Voucher[] = [];
    totalAmount: number = 0;
    totalSelected: number = 0;
    menuItems: MenuItem[] = [];
    searchForm: FormGroup;

    constructor(
        private store: Store<any>,
        public router: Router,
        private fb: FormBuilder,
        private confirmationService: ConfirmationService) {
        this.undisbursedVouchers$ = this.store.pipe(select(selectUndisbursedVouchers));
        this.todayPaymentBudget$ = this.store.pipe(select(selectTodayPaymentBudget));

        this.searchForm = this.fb.group({
            keyword: [null, Validators.required],
            paymentMethod: [PaymentMethod.EFT, Validators.required]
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

    search() {
        this.store.dispatch(findUndisbursedVouchersAction({
            filter: this.searchForm.controls['keyword'].value ? this.searchForm.controls['keyword'].value : '',
            paymentMethod: PaymentMethod.EFT,
            voucherType: VoucherType.WITHDRAWAL, // todo
        }));

        this.store.dispatch(findTodayPaymentBudgetAction());
    }

    reset() {
    }

    onRowSelect(voucher: Voucher) {
        // setTimeout(() => {
        if (!this.vouchers.includes(voucher)) {
            this.undisbursedVouchers$.pipe(take(1)).subscribe(v => {
                const filteredVouchers = v.filter(v => v.voucherNo === voucher.voucherNo);
                this.vouchers = this.vouchers.concat(filteredVouchers);
                this.calculateTotalPayable();
            });
        }
        // }, 0);
    }

    onRowUnselect(voucher: Voucher) {
        // setTimeout(() => {
        if (this.vouchers.includes(voucher)) {
            this.vouchers = this.vouchers.filter(vr => vr.voucherNo !== voucher.voucherNo);
            this.calculateTotalPayable();
        }
        // }, 0);
    }

    private clearSelection() {
        this.vouchers = [];
    }

    calculateTotalPayable() {
        this.totalAmount = this.vouchers.reduce((total, curr) => total += curr.amount, 0);
        this.totalSelected = this.vouchers.length;
    }

    onHeaderCheckboxToggle(checked: boolean) {
        console.log('Header Checkbox Toggled:', checked);
        if (checked) {
            this.undisbursedVouchers$.pipe(take(1)).subscribe(v => {
                this.vouchers = v;
            });
        } else {
            this.vouchers = [];
        }
        this.calculateTotalPayable();
    }

    generateDisbursement() {
        if (this.vouchers.length === 0) {
            this.store.dispatch(toastErrorWithSummaryAction({summary: 'Please select voucher'}));
            return;
        }
        console.log(`selected vouchers ${this.vouchers.length}`);

        if (this.vouchers.length !== 0) {
            this.confirmationService.confirm({
                message: `You are generating ${this.searchForm.value.paymentMethod}<br>With ${this.vouchers.length} voucher(s) <br> with total of RM ${this.totalAmount.toLocaleString()}`,
                accept: () => {
                    this.store.dispatch(generateDisbursementAction(
                        {
                            paymentMethod: this.searchForm.get('paymentMethod').value,
                            vouchers: this.vouchers
                        }
                    ));
                    this.clearSelection();
                }
            });
        }
    }


    onGlobalFilter(event: Event) {
        // var filter = (event.target as HTMLInputElement).value;
        console.log('search');
        this.search(); // todo
    }
}
