import {Partner} from "@app/shared/models/partner.model";
import {BusinessMonth} from "@app/shared/models/business-month.model";
import {ContributorAccount} from "@app/shared/models/contributor-account.model";


export interface PartnerGarnishmentTaskStarter {
    description: string;
    partner: Partner;
    account: ContributorAccount;
}


export const initPartnerGarnishmentTaskStarter: PartnerGarnishmentTaskStarter = {
    account: undefined,
    partner: undefined,
    description: ""
};

