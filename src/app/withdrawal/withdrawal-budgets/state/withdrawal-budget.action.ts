import {createAction, props} from '@ngrx/store';
import {ApplicationError} from '@app/shared/models/application-error.model';
import {ApplicationSuccess} from '@app/shared/models/application-success.model';
import {WithdrawalBudget, WithdrawalBudgetResult} from '@app/shared/models/withdrawal-budget.model';
import {Withdrawal} from "@app/shared/models/withdrawal.model";

export const FIND_WITHDRAWAL_BUDGETS = '[WithdrawalBudget] Find  Withdrawal Budgets';
export const FIND_WITHDRAWAL_BUDGETS_SUCCESS = '[WithdrawalBudget] Find  Withdrawal Budgets Success';
export const FIND_WITHDRAWAL_BUDGETS_ERROR = '[WithdrawalBudget] Find  Withdrawal Budgets Error';
export const FIND_WITHDRAWAL_BUDGET_BY_UUID = '[WithdrawalBudget] Find Withdrawal Budget By Uuid';
export const FIND_WITHDRAWAL_BUDGET_BY_UUID_SUCCESS = '[WithdrawalBudget] Find Withdrawal Budget By Uuid Success';
export const FIND_WITHDRAWAL_BUDGET_BY_UUID_ERROR = '[WithdrawalBudget] Find Withdrawal Budget By Uuid Error';
export const UPDATE_WITHDRAWAL_BUDGET = '[WithdrawalBudget] Update Withdrawal Budget Success';
export const UPDATE_WITHDRAWAL_BUDGET_SUCCESS = '[WithdrawalBudget] Update Withdrawal Budget Success';
export const UPDATE_WITHDRAWAL_BUDGET_ERROR = '[WithdrawalBudget] Update Withdrawal Budget Error';

// withdrawals
export const FIND_WITHDRAWALS = '[WithdrawalBudget] Find Withdrawalss';
export const FIND_WITHDRAWALS_SUCCESS = '[WithdrawalBudget] Find Withdrawalss Success';
export const FIND_WITHDRAWALS_ERROR = '[WithdrawalBudget] Find Withdrawalss Error';


export const findWithdrawalBudgetsAction = createAction(
    FIND_WITHDRAWAL_BUDGETS,
    props<{ year: number }>());

export const findWithdrawalBudgetsSuccessAction = createAction(
    FIND_WITHDRAWAL_BUDGETS_SUCCESS,
    props<{ budgets: WithdrawalBudget[] }>());

export const findWithdrawalBudgetsErrorAction = createAction(
    FIND_WITHDRAWAL_BUDGETS_ERROR,
    props<ApplicationError>());

export const findWithdrawalBudgetByUuidAction = createAction(
    FIND_WITHDRAWAL_BUDGET_BY_UUID,
    props<{ uuid: string }>());

export const findWithdrawalBudgetByUuidSuccessAction = createAction(
    FIND_WITHDRAWAL_BUDGET_BY_UUID_SUCCESS,
    props<WithdrawalBudget>());

export const findWithdrawalBudgetByUuidErrorAction = createAction(
    FIND_WITHDRAWAL_BUDGET_BY_UUID_ERROR,
    props<ApplicationError>());


export const updateWithdrawalBudgetAction = createAction(
    UPDATE_WITHDRAWAL_BUDGET,
    props<WithdrawalBudget>());

export const updateWithdrawalBudgetSuccessAction = createAction(
    UPDATE_WITHDRAWAL_BUDGET_SUCCESS,
    props<ApplicationSuccess>());

export const updateWithdrawalBudgetErrorAction = createAction(
    UPDATE_WITHDRAWAL_BUDGET_ERROR,
    props<ApplicationError>());

// withdrawals
export const findWithdrawalsAction = createAction(
    FIND_WITHDRAWALS,
    props<WithdrawalBudget>());

export const findWithdrawalsSuccessAction = createAction(
    FIND_WITHDRAWALS_SUCCESS,
    props<{ withdrawals: Withdrawal[] }>());

export const findWithdrawalsErrorAction = createAction(
    FIND_WITHDRAWALS_ERROR,
    props<ApplicationError>());
