import {Partner} from "@app/shared/models/partner.model";
import {BusinessMonth} from "@app/shared/models/business-month.model";


export interface PartnerPaymentTaskStarter {
    description: string;
    partner: Partner;
    month:BusinessMonth;
}


export const initPartnerPaymentTaskStarter: PartnerPaymentTaskStarter = {
    month: undefined, partner: undefined,
    description: ""
};

