import {ReferralType} from "@app/shared/models/referral-type.enum";


export interface ReferralTaskStarter {
    description: string;
    referralType: ReferralType;
}


export const initReferralDrafter: ReferralTaskStarter = {
    description: "", referralType: undefined
};

