// begin:upload
import {createAction, props} from "@ngrx/store";
import {Voucher, VoucherResult} from "@app/shared/models/voucher.model";
import {ApplicationError} from "@app/shared/models/application-error.model";
import {Disbursement} from "@app/shared/models/disbursement.model";
import {ApplicationSuccess} from "@app/shared/models/application-success.model";
import {
    PROCESS_DISBURSEMENT,
    PROCESS_DISBURSEMENT_ERROR,
    PROCESS_DISBURSEMENT_SUCCESS
} from "@app/payment/disbursements/store/disbursement.action";

export const FIND_PAGED_VOUCHERS = '[Voucher] Find Paged Voucher';
export const FIND_PAGED_VOUCHERS_SUCCESS = '[Voucher] Find Paged Voucher Success';
export const FIND_PAGED_VOUCHERS_ERROR = '[Voucher] Find Paged Voucher Error';
export const FIND_VOUCHER_BY_UUID = '[Voucher] Find Channel Contribution Upload by Batch No';
export const FIND_VOUCHER_BY_UUID_SUCCESS = '[Voucher] Find Channel Contribution Upload by Batch No Success';
export const FIND_VOUCHER_BY_UUID_ERROR = '[Voucher] Find Channel Contribution Upload by Batch No Error';

// business
export const CANCEL_VOUCHER = '[Voucher] Cancel Voucher';
export const CANCEL_VOUCHER_SUCCESS = '[Voucher] Cancel Voucher success';
export const CANCEL_VOUCHER_ERROR = '[Voucher] Cancel Voucher error';
export const DORMANT_VOUCHER = '[Voucher] dormant Voucher';
export const DORMANT_VOUCHER_SUCCESS = '[Voucher] dormant Voucher success';
export const DORMANT_VOUCHER_ERROR = '[Voucher] dormant Voucher error';


// finder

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


// business

export const cancelVoucherAction = createAction(
    CANCEL_VOUCHER,
    props<Voucher>());

export const cancelVouchersSuccessAction = createAction(
    CANCEL_VOUCHER_SUCCESS,
    props<ApplicationSuccess>());

export const cancelVouchersErrorAction = createAction(
    CANCEL_VOUCHER_ERROR,
    props<ApplicationError>());

export const dormantVoucherAction = createAction(
    DORMANT_VOUCHER,
    props<Voucher>());

export const dormantVouchersSuccessAction = createAction(
    DORMANT_VOUCHER_SUCCESS,
    props<ApplicationSuccess>());

export const dormantVouchersErrorAction = createAction(
    DORMANT_VOUCHER_ERROR,
    props<ApplicationError>());
