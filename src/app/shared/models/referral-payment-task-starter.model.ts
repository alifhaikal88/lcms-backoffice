import {PaymentType} from "@app/shared/models/payment-type.enum";


export interface ReferralPaymentTaskStarter {
    description: string;
    paymentType: PaymentType;
}


export const initReferralDrafter: ReferralPaymentTaskStarter = {
    description: "", paymentType: undefined
};

