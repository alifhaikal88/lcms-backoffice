import {
    Voucher,
    VoucherResult, initVoucher,
    initVoucherResult,
    initVouchers
} from "@app/shared/models/voucher.model";

export interface VoucherState {
    voucherResult: VoucherResult;
    voucher: Voucher;
}

export const initState: VoucherState = {
    voucherResult: initVoucherResult,
    voucher: initVoucher,
}
