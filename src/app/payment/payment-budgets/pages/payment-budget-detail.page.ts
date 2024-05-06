import {ActivatedRoute, Router} from '@angular/router';
import {UntilDestroy, untilDestroyed} from '@ngneat/until-destroy';
import {Observable} from 'rxjs';
import {select, Store} from '@ngrx/store';
import {Component, OnDestroy, OnInit} from '@angular/core';
import {ConfirmationService, MenuItem} from 'primeng/api';
import {PaymentBudget} from "@app/shared/models/payment-budget.model";
import {FormBuilder, FormGroup} from "@angular/forms";
import {selectPaymentBudget, selectVouchers} from "@app/payment/payment-budgets/store/payment-budget.selector";
import {
    findPaymentBudgetByUuidAction, findVouchersAction,
    updatePaymentBudgetAction
} from "@app/payment/payment-budgets/store/payment-budget.action";
import {filter} from "rxjs/operators";
import {ContextMenu} from "primeng/contextmenu";
import {Payment} from "@app/shared/models/payment.model";
import {Voucher} from "@app/shared/models/voucher.model";

@UntilDestroy()
@Component({
    selector: 'lcms-payment-budget-detail-page',
    templateUrl: './payment-budget-detail.page.html',
})
export class PaymentBudgetDetailPage implements OnInit, OnDestroy {
    paymentBudget$: Observable<PaymentBudget>;
    paymentBudget!: PaymentBudget;
    vouchers$: Observable<Voucher[]>;
    editorForm: FormGroup;
    actionMenuItems!: MenuItem[];
    printMenuItems!: MenuItem[];

    constructor(
        private store: Store<any>,
        public route: ActivatedRoute,
        public router: Router,
        private fb: FormBuilder,
        private confirmationService: ConfirmationService) {
        this.paymentBudget$ = this.store.pipe(select(selectPaymentBudget));
        this.vouchers$ = this.store.pipe(select(selectVouchers));
        this.editorForm = this.fb.group({});
    }

    ngOnInit(): void {
        this.initializeActionMenu();
        this.initializePrintMenu();

        this.route.params.subscribe((params) => {
            const uuid = params['uuid'];
            console.log(`${uuid}`);
            this.store.dispatch(findPaymentBudgetByUuidAction({uuid: uuid}));
        });

        this.paymentBudget$.pipe(
            untilDestroyed(this),
            filter(budget => budget.id != null))
            .subscribe(budget => {
                this.paymentBudget = budget;
                this.store.dispatch(findVouchersAction(budget));

                // menu
                this.initializeActionMenu();
                this.setupActionMenu();
            });
    }

    update() {
        const payload = {...this.paymentBudget, ...this.editorForm.value};
        this.confirmationService.confirm({
            message: 'Are sure you want to perform this action?',
            header: 'Confirm',
            icon: 'pi pi-exclamation-triangle',
            accept: () => {
                this.store.dispatch(updatePaymentBudgetAction(payload));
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

    viewVoucher(voucher: Voucher) {
        this.router.navigate(['/payment/vouchers/', voucher.uuid]);
    }

    back() {
        this.router.navigate(['/payment/payment-budgets']);
    }

    ngOnDestroy(): void {
    }

}
