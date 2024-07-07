import {Component, OnDestroy, OnInit} from '@angular/core';
import {UntilDestroy, untilDestroyed} from "@ngneat/until-destroy";
import {DashboardService} from "@app/services/dashboard.service";
import {PaymentBudget} from "@app/shared/models/payment-budget.model";
import {Router} from "@angular/router";

@UntilDestroy()
@Component({
    selector: 'lcms-recent-payment-budget-card',
    templateUrl: './recent-payment-budget.card.html',
    styles: [`.bg-today {
        background-color: #f8d7da;
    }`]
})
export class RecentPaymentBudgetCard implements OnInit, OnDestroy {

    budgets: PaymentBudget[] = null;

    constructor(
        private router: Router,
        private dashboardService: DashboardService) {
    }

    ngOnInit(): void {
        this.dashboardService.findMsdRecentPaymentBudgets().pipe(
            untilDestroyed(this))
            .subscribe(budgets => {
                    this.budgets = budgets;
                }
            );
    }

    goToPaymentBudgets() {
        this.router.navigate(['/payment/payment-budgets']);
    }

    viewPaymentBudget(budget: PaymentBudget) {
        this.router.navigate(['/payment/payment-budgets', budget.uuid]);
    }

    ngOnDestroy(): void {
    }
}
