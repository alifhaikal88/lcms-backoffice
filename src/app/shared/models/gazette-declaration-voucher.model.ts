import {MetaObject} from "@app/shared/models/meta-object.model";
import {Voucher} from "@app/shared/models/voucher.model";

export interface GazetteDeclarationVoucher extends MetaObject{
    voucher: Voucher;
}

export interface GazetteDeclarationVoucherResult {
    data: GazetteDeclarationVoucher[];
    totalSize: number;
    page: number;
}

export const initGazetteDeclarationVoucher: GazetteDeclarationVoucher = {
    voucher: undefined,
    id: 0
};

export const initGazetteDeclarationVouchers: GazetteDeclarationVoucher[] = [];

export const initGazetteDeclarationVoucherResult: GazetteDeclarationVoucherResult = {
    data: [], totalSize: 0, page: 0
};
