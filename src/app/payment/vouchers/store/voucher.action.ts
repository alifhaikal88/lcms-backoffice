// begin:upload
import {createAction, props} from "@ngrx/store";
import {
    Voucher,
    VoucherResult
} from "@app/shared/models/voucher.model";
import {ApplicationError} from "@app/shared/models/application-error.model";

export const FIND_PAGED_VOUCHERS = '[Voucher] Find Paged Voucher';
export const FIND_PAGED_VOUCHERS_SUCCESS = '[Voucher] Find Paged Voucher Success';
export const FIND_PAGED_VOUCHERS_ERROR = '[Voucher] Find Paged Voucher Error';
export const FIND_VOUCHER_BY_UUID = '[Voucher] Find Channel Contribution Upload by Batch No';
export const FIND_VOUCHER_BY_UUID_SUCCESS = '[Voucher] Find Channel Contribution Upload by Batch No Success';
export const FIND_VOUCHER_BY_UUID_ERROR = '[Voucher] Find Channel Contribution Upload by Batch No Error';


// upload

export const findPagedVouchersAction = createAction(
    FIND_PAGED_VOUCHERS,
    props<{ filter: string, page: number }>());

export const findPagedVouchersSuccessAction = createAction(
    FIND_PAGED_VOUCHERS_SUCCESS,
    props<VoucherResult>());

export const findPagedVouchersErrorAction = createAction(
    FIND_PAGED_VOUCHERS_ERROR,
    props<ApplicationError>());

export const findVoucherByUuidAction = createAction(
    FIND_VOUCHER_BY_UUID,
    props<{ uuid: string }>());

export const findVoucherByUuidSuccessAction = createAction(
    FIND_VOUCHER_BY_UUID_SUCCESS,
    props<Voucher>());

export const findVoucherByUuidErrorAction = createAction(
    FIND_VOUCHER_BY_UUID_ERROR,
    props<ApplicationError>());
