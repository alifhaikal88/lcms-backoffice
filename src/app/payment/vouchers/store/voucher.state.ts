import {initVoucher, initVoucherResult, Voucher, VoucherResult} from "@app/shared/models/voucher.model";

export interface VoucherState {
    voucherResult: VoucherResult;
    voucher: Voucher;
}

export const initState: VoucherState = {
    voucherResult: initVoucherResult,
    voucher: initVoucher,
}
