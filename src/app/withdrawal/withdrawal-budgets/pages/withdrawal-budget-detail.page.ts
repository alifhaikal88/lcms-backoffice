import {ActivatedRoute, Router} from '@angular/router';
import {UntilDestroy, untilDestroyed} from '@ngneat/until-destroy';
import {Observable} from 'rxjs';
import {select, Store} from '@ngrx/store';
import {Component, OnDestroy, OnInit} from '@angular/core';
import {ConfirmationService, MenuItem} from 'primeng/api';
import {WithdrawalBudget} from "@app/shared/models/withdrawal-budget.model";
import {FormBuilder, FormGroup, Validators} from "@angular/forms";
import {
    selectWithdrawals,
    selectWithdrawalBudget
} from "@app/withdrawal/withdrawal-budgets/state/withdrawal-budget.selector";
import {
    findWithdrawalBudgetByUuidAction,
    findWithdrawalsAction,
    updateWithdrawalBudgetAction
} from "@app/withdrawal/withdrawal-budgets/state/withdrawal-budget.action";
import {filter} from "rxjs/operators";
import {ContextMenu} from "primeng/contextmenu";
import {Withdrawal} from "@app/shared/models/withdrawal.model";

@UntilDestroy()
@Component({
    selector: 'lcms-withdrawal-budget-detail-page',
    templateUrl: './withdrawal-budget-detail.page.html',
})
export class WithdrawalBudgetDetailPage implements OnInit, OnDestroy {
    withdrawalBudget$: Observable<WithdrawalBudget>;
    withdrawalBudget!: WithdrawalBudget;
    withdrawals$: Observable<Withdrawal[]>;
    editorForm: FormGroup;
    actionMenuItems!: MenuItem[];
    printMenuItems!: MenuItem[];

    constructor(
        private store: Store<any>,
        public route: ActivatedRoute,
        public router: Router,
        private fb: FormBuilder,
        private confirmationService: ConfirmationService) {
        this.withdrawalBudget$ = this.store.pipe(select(selectWithdrawalBudget));
        this.withdrawals$ = this.store.pipe(select(selectWithdrawals));
        this.editorForm = this.fb.group({});
    }

    ngOnInit(): void {
        this.initializeActionMenu();
        this.initializePrintMenu();

        this.route.params.subscribe((params) => {
            const uuid = params['uuid'];
            console.log(`${uuid}`);
            this.store.dispatch(findWithdrawalBudgetByUuidAction({uuid: uuid}));
        });

        this.withdrawalBudget$.pipe(
            untilDestroyed(this),
            filter(budget => budget.id != null))
            .subscribe(budget => {
                this.withdrawalBudget = budget;
                this.store.dispatch(findWithdrawalsAction(budget));

                // menu
                this.initializeActionMenu();
                this.setupActionMenu();
            });
    }

    update() {
        const payload = {...this.withdrawalBudget, ...this.editorForm.value};
        this.confirmationService.confirm({
            message: 'Are sure you want to perform this action?',
            header: 'Confirm',
            icon: 'pi pi-exclamation-triangle',
            accept: () => {
                this.store.dispatch(updateWithdrawalBudgetAction(payload));
            }
        });
    }

    initializePrintMenu() {
        this.printMenuItems = [];
    }

    initializeActionMenu() {
        this.actionMenuItems = [];
    }

    setupActionMenu() {
    }

    onShowMenu(event: MouseEvent, contextMenu: ContextMenu): void {
        event.stopPropagation();
        event.preventDefault();
        if (contextMenu?.model?.length !== 0) {
            contextMenu.show(event);
        }
    }

    viewWithdrawal(withdrawal: Withdrawal) {
        this.router.navigate(['withdrawal/program-withdrawals/', withdrawal.uuid]);
    }

    back() {
        this.router.navigate(['withdrawal/withdrawal-budgets']);
    }

    ngOnDestroy(): void {
    }

}
