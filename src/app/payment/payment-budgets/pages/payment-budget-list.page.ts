import {Component, OnInit} from '@angular/core';
import {select, Store} from '@ngrx/store';
import {Observable} from 'rxjs';
import {ConfirmationService} from 'primeng/api';
import {Router} from '@angular/router';
import {PaymentBudget} from '@app/shared/models/payment-budget.model';
import {
    findPaymentBudgetsAction,
    updatePaymentBudgetAction
} from '@app/payment/payment-budgets/store/payment-budget.action';
import {selectPaymentBudgets} from '@app/payment/payment-budgets/store/payment-budget.selector';
import {FormBuilder, FormGroup} from "@angular/forms";

@Component({
    selector: 'lcms-payment-budget-list-page',
    templateUrl: './payment-budget-list.page.html'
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

        this.searchForm = this.fb.group({
            filter: [''],
        });
    }

    ngOnInit(): void {
        this.search(); // todo form
    }

    search() {
        this.store.dispatch(findPaymentBudgetsAction({
            year: 2024
        }));
    }

    reset() {
        this.store.dispatch(findPaymentBudgetsAction({
            year: 2024
        }));
    }

    loadPaymentBudgets($event: any) {
        this.store.dispatch(findPaymentBudgetsAction({
            year: 2024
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
