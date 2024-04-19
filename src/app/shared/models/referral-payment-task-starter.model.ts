import {ReferralPaymentType} from "@app/shared/models/referral-payment-type.enum";


export interface ReferralPaymentTaskStarter {
    description: string;
    paymentType: ReferralPaymentType;
}


export const initReferralDrafter: ReferralPaymentTaskStarter = {
    description: "", paymentType: undefined
};

