import {Voucher} from "@app/shared/models/voucher.model";
import {PaymentMethod} from "@app/shared/models/payment-method.enum";


export interface DisbursementGenerator {
    paymentMethod: PaymentMethod,
    vouchers: Voucher[];
}


export const initDisbursementGenerator: DisbursementGenerator = {
    paymentMethod: PaymentMethod.EFT,
    vouchers: []
};

