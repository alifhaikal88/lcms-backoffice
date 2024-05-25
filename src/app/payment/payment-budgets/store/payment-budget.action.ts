import {createAction, props} from '@ngrx/store';
import {ApplicationError} from '@app/shared/models/application-error.model';
import {ApplicationSuccess} from '@app/shared/models/application-success.model';
import {PaymentBudget} from '@app/shared/models/payment-budget.model';
import {Voucher} from "@app/shared/models/voucher.model";

export const FIND_PAYMENT_BUDGETS = '[PaymentBudget] Find  Payment Budgets';
export const FIND_PAYMENT_BUDGETS_SUCCESS = '[PaymentBudget] Find  Payment Budgets Success';
export const FIND_PAYMENT_BUDGETS_ERROR = '[PaymentBudget] Find  Payment Budgets Error';
export const FIND_PAYMENT_BUDGET_BY_UUID = '[PaymentBudget] Find Payment Budget By Uuid';
export const FIND_PAYMENT_BUDGET_BY_UUID_SUCCESS = '[PaymentBudget] Find Payment Budget By Uuid Success';
export const FIND_PAYMENT_BUDGET_BY_UUID_ERROR = '[PaymentBudget] Find Payment Budget By Uuid Error';
export const UPDATE_PAYMENT_BUDGET = '[PaymentBudget] Update Payment Budget Success';
export const UPDATE_PAYMENT_BUDGET_SUCCESS = '[PaymentBudget] Update Payment Budget Success';
export const UPDATE_PAYMENT_BUDGET_ERROR = '[PaymentBudget] Update Payment Budget Error';

// vouchers
export const FIND_VOUCHERS = '[PaymentBudget] Find Voucherss';
export const FIND_VOUCHERS_SUCCESS = '[PaymentBudget] Find Voucherss Success';
export const FIND_VOUCHERS_ERROR = '[PaymentBudget] Find Voucherss Error';

// budget
export const FIND_TODAY_PAYMENT_BUDGET = '[PaymentBudget] Find  Payment Budget';
export const FIND_TODAY_PAYMENT_BUDGET_SUCCESS = '[PaymentBudget] Find Payment Budget By Id Success';
export const FIND_TODAY_PAYMENT_BUDGET_ERROR = '[PaymentBudget] Find Payment Budget By Id Error';


export const findPaymentBudgetsAction = createAction(
    FIND_PAYMENT_BUDGETS,
    props<{ month: number, year: number }>());

export const findPaymentBudgetsSuccessAction = createAction(
    FIND_PAYMENT_BUDGETS_SUCCESS,
    props<{ budgets: PaymentBudget[] }>());

export const findPaymentBudgetsErrorAction = createAction(
    FIND_PAYMENT_BUDGETS_ERROR,
    props<ApplicationError>());

export const findPaymentBudgetByUuidAction = createAction(
    FIND_PAYMENT_BUDGET_BY_UUID,
    props<{ uuid: string }>());

export const findPaymentBudgetByUuidSuccessAction = createAction(
    FIND_PAYMENT_BUDGET_BY_UUID_SUCCESS,
    props<PaymentBudget>());

export const findPaymentBudgetByUuidErrorAction = createAction(
    FIND_PAYMENT_BUDGET_BY_UUID_ERROR,
    props<ApplicationError>());


export const updatePaymentBudgetAction = createAction(
    UPDATE_PAYMENT_BUDGET,
    props<PaymentBudget>());

export const updatePaymentBudgetSuccessAction = createAction(
    UPDATE_PAYMENT_BUDGET_SUCCESS,
    props<ApplicationSuccess>());

export const updatePaymentBudgetErrorAction = createAction(
    UPDATE_PAYMENT_BUDGET_ERROR,
    props<ApplicationError>());

// vouchers
export const findVouchersAction = createAction(
    FIND_VOUCHERS,
    props<PaymentBudget>());

export const findVouchersSuccessAction = createAction(
    FIND_VOUCHERS_SUCCESS,
    props<{ vouchers: Voucher[] }>());

export const findVouchersErrorAction = createAction(
    FIND_VOUCHERS_ERROR,
    props<ApplicationError>());

// today

export const findTodayPaymentBudgetAction = createAction(
    FIND_TODAY_PAYMENT_BUDGET);

export const findTodayPaymentBudgetSuccessAction = createAction(
    FIND_TODAY_PAYMENT_BUDGET_SUCCESS,
    props<PaymentBudget>());

export const findTodayPaymentBudgetErrorAction = createAction(
    FIND_TODAY_PAYMENT_BUDGET_ERROR,
    props<ApplicationError>());
