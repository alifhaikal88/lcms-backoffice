import {Component, OnInit} from '@angular/core';
import {select, Store} from '@ngrx/store';
import {Observable} from 'rxjs';
import {ConfirmationService} from 'primeng/api';
import {Router} from '@angular/router';
import {WithdrawalBudget} from '@app/shared/models/withdrawal-budget.model';
import {
    findWithdrawalBudgetsAction,
    updateWithdrawalBudgetAction
} from '@app/withdrawal/withdrawal-budgets/state/withdrawal-budget.action';
import {
    selectWithdrawalBudgets
} from '@app/withdrawal/withdrawal-budgets/state/withdrawal-budget.selector';
import {LIMIT} from "@app/app.constants";
import {FormBuilder, FormGroup} from "@angular/forms";

@Component({
    selector: 'lcms-withdrawal-budget-list-page',
    templateUrl: './withdrawal-budget-list.page.html'
})
export class WithdrawalBudgetListPage implements OnInit {
    withdrawalBudgets$: Observable<WithdrawalBudget[]>;
    selected: WithdrawalBudget | null = null;
    display: boolean = false;
    searchForm: FormGroup;

    constructor(
        private store: Store<any>,
        private fb: FormBuilder,
        private confirmationService: ConfirmationService,
        private router: Router) {
        this.withdrawalBudgets$ = this.store.pipe(select(selectWithdrawalBudgets));

        this.searchForm = this.fb.group({
            filter: [''],
        });
    }

    ngOnInit(): void {
        this.search(); // todo form
    }

    search() {
        this.store.dispatch(findWithdrawalBudgetsAction({
            year: 2024
        }));
    }

    reset() {
        this.store.dispatch(findWithdrawalBudgetsAction({
            year: 2024
        }));
    }

    loadWithdrawalBudgets($event: any) {
        this.store.dispatch(findWithdrawalBudgetsAction({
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

    update(withdrawalBudget: WithdrawalBudget) {
        this.selected = withdrawalBudget;
        this.show();
    }

    onUpdate(withdrawalBudget: WithdrawalBudget): void {
        this.confirmationService.confirm({
            message: 'Are you sure that you want to perform this action?',
            header: 'Update Business Year',
            accept: () => {
                this.store.dispatch(updateWithdrawalBudgetAction(withdrawalBudget));
            }
        });
    }

    view(withdrawalBudget: WithdrawalBudget) {
        this.router.navigate(['/withdrawal/withdrawal-budgets', withdrawalBudget.uuid]);
    }

    onGlobalFilter(event: Event) {
        var filter = (event.target as HTMLInputElement).value;
    }
}
