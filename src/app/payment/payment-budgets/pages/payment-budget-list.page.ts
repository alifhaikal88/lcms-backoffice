import {Component, OnInit} from '@angular/core';
import {select, Store} from '@ngrx/store';
import {debounceTime, Observable} from 'rxjs';
import {ConfirmationService} from 'primeng/api';
import {Router} from '@angular/router';
import {PaymentBudget} from '@app/shared/models/payment-budget.model';
import {
    findPaymentBudgetsAction,
    updatePaymentBudgetAction
} from '@app/payment/payment-budgets/store/payment-budget.action';
import {selectPaymentBudgets} from '@app/payment/payment-budgets/store/payment-budget.selector';
import {FormBuilder, FormGroup, Validators} from "@angular/forms";

@Component({
    selector: 'lcms-payment-budget-list-page',
    templateUrl: './payment-budget-list.page.html',
    styles: [`.bg-today {
        background-color: #f8d7da;
    }`]
})
export class PaymentBudgetListPage implements OnInit {
    paymentBudgets$: Observable<PaymentBudget[]>;
    selected: PaymentBudget | null = null;
    display: boolean = false;
    searchForm: FormGroup;

    constructor(
        private store: Store<any>,
        private fb: FormBuilder,
        private confirmationService: ConfirmationService,
        private router: Router) {
        this.paymentBudgets$ = this.store.pipe(select(selectPaymentBudgets));

    }

    ngOnInit(): void {
        const currentDate = new Date(); // Get the current date
        const currentYear = currentDate.getFullYear(); // Extract the current year
        const currentMonth = currentDate.getMonth() + 1; // Extract the current month (add 1 because getMonth() is zero-based)

        this.searchForm = this.fb.group({
            year: [currentYear, Validators.required],
            month: [currentMonth, Validators.required],
        });

        this.search();

        this.searchForm.valueChanges.pipe(
            debounceTime(300) // debounce for 300 ms
        ).subscribe(() => {
            if (this.searchForm.valid) {
                this.search();
            }
        });
    }

    search() {
        this.store.dispatch(findPaymentBudgetsAction({
            month: this.searchForm.get('month').value,
            year: this.searchForm.get('year').value,
        }))
    }

    loadPaymentBudgets($event: any) {
        this.store.dispatch(findPaymentBudgetsAction({
            month: this.searchForm.get('month').value,
            year: this.searchForm.get('year').value,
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

    update(paymentBudget: PaymentBudget) {
        this.selected = paymentBudget;
        this.show();
    }

    onUpdate(paymentBudget: PaymentBudget): void {
        this.confirmationService.confirm({
            message: 'Are you sure that you want to perform this action?',
            header: 'Update Business Year',
            accept: () => {
                this.store.dispatch(updatePaymentBudgetAction(paymentBudget));
            }
        });
    }

    view(paymentBudget: PaymentBudget) {
        this.router.navigate(['/payment/payment-budgets', paymentBudget.uuid]);
    }

    onGlobalFilter(event: Event) {
        var filter = (event.target as HTMLInputElement).value;
    }
}
