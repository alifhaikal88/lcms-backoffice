import {Action, createReducer, on} from '@ngrx/store';
import {
    VoucherState,
    initState
} from "@app/payment/vouchers/store/voucher.state";
import {
    findVoucherByUuidSuccessAction,
    findPagedVouchersSuccessAction,
} from "@app/payment/vouchers/store/voucher.action";


const reducer = createReducer(
    initState,
    on(findVoucherByUuidSuccessAction, (state, processor) => {
        return {...state, voucher: processor};
    }),
    on(findPagedVouchersSuccessAction, (state, result) => {
        return {...state, voucherResult: result};
    }),
);

export function voucherReducer(state: VoucherState | undefined, action: Action) {
    return reducer(state, action);
}
