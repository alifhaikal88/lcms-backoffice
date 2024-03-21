import {ReferralPaymentType} from "@app/shared/models/referral-payment-type.enum";


export interface ReferralPaymentTaskStarter {
    description: string;
    referralType: ReferralPaymentType;
}


export const initReferralDrafter: ReferralPaymentTaskStarter = {
    description: "", referralType: undefined
};

