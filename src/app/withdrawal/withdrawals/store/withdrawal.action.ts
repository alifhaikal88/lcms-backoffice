import {createAction, props} from '@ngrx/store';
import {ApplicationError} from '@app/shared/models/application-error.model';
import {ApplicationSuccess} from '@app/shared/models/application-success.model';
import {Withdrawal, WithdrawalResult} from "@app/shared/models/withdrawal.model";

export const FIND_PAGED_WITHDRAWALS = '[Withdrawal] Find Paged Withdrawals';
export const FIND_PAGED_WITHDRAWALS_SUCCESS = '[Withdrawal] Find Paged Withdrawals Success';
export const FIND_PAGED_WITHDRAWALS_ERROR = '[Withdrawal] Find Paged Withdrawals Error';
export const LOOKUP_WITHDRAWALS = '[Withdrawal] Lookup Paged Withdrawals';
export const LOOKUP_WITHDRAWALS_SUCCESS = '[Withdrawal] Lookup Paged Withdrawals Success';
export const LOOKUP_WITHDRAWALS_ERROR = '[Withdrawal] Lookup Paged Withdrawals Error';
export const FIND_WITHDRAWAL_BY_ID = '[Withdrawal] Find Withdrawal By Id ';
export const FIND_WITHDRAWAL_BY_ID_SUCCESS = '[Withdrawal] Find Withdrawal By Id Success';
export const FIND_WITHDRAWAL_BY_ID_ERROR = '[Withdrawal] Find Withdrawal By Id Error';
export const FIND_WITHDRAWAL_BY_UUID = '[Withdrawal] Find Withdrawal By Uuid ';
export const FIND_WITHDRAWAL_BY_UUID_SUCCESS = '[Withdrawal] Find Withdrawal By Uuid Success';
export const FIND_WITHDRAWAL_BY_UUID_ERROR = '[Withdrawal] Find Withdrawal By Uuid Error';
export const UPDATE_WITHDRAWAL = '[Withdrawal] Update Withdrawal';
export const UPDATE_WITHDRAWAL_SUCCESS = '[Withdrawal] Update Withdrawal Success';
export const UPDATE_WITHDRAWAL_ERROR = '[Withdrawal] Update Withdrawal Error';

export const findPagedWithdrawalsAction = createAction(
    FIND_PAGED_WITHDRAWALS,
    props<{ filter: string, limit:number, page: number }>());

export const findPagedWithdrawalsSuccessAction = createAction(
    FIND_PAGED_WITHDRAWALS_SUCCESS,
    props<WithdrawalResult>());

export const findPagedWithdrawalsErrorAction = createAction(
    FIND_PAGED_WITHDRAWALS_ERROR,
    props<ApplicationError>());
export const lookupWithdrawalsAction = createAction(
    LOOKUP_WITHDRAWALS,
    props<{ filter: string }>());

export const lookupWithdrawalsSuccessAction = createAction(
    LOOKUP_WITHDRAWALS_SUCCESS,
    props<{ choices: Withdrawal[] }>());

export const lookupWithdrawalsErrorAction = createAction(
    LOOKUP_WITHDRAWALS_ERROR,
    props<ApplicationError>());

export const findWithdrawalByIdAction = createAction(
    FIND_WITHDRAWAL_BY_ID,
    props<{ id: number }>());

export const findWithdrawalByIdSuccessAction = createAction(
    FIND_WITHDRAWAL_BY_ID_SUCCESS,
    props<Withdrawal>());

export const findWithdrawalByIdErrorAction = createAction(
    FIND_WITHDRAWAL_BY_ID_ERROR,
    props<ApplicationError>());

export const findWithdrawalByUuidAction = createAction(
    FIND_WITHDRAWAL_BY_UUID,
    props<{ uuid: string }>());

export const findWithdrawalByUuidSuccessAction = createAction(
    FIND_WITHDRAWAL_BY_UUID_SUCCESS,
    props<Withdrawal>());

export const findWithdrawalByUuidErrorAction = createAction(
    FIND_WITHDRAWAL_BY_UUID_ERROR,
    props<ApplicationError>());

export const updateWithdrawalAction = createAction(
    UPDATE_WITHDRAWAL,
    props<Withdrawal>());

export const updateWithdrawalSuccessAction = createAction(
    UPDATE_WITHDRAWAL_SUCCESS,
    props<ApplicationSuccess>());

export const updateWithdrawalErrorAction = createAction(
    UPDATE_WITHDRAWAL_ERROR,
    props<ApplicationError>());
