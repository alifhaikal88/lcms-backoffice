import {DischargeCode} from "@app/shared/models/discharge-code.model";
import {EosCode} from "@app/shared/models/eos-code.model";


export interface ContributorServiceBatfReviser {
    unfit: boolean;
}


export const initContributorServiceBatfReviser: ContributorServiceBatfReviser = {
    unfit: false,
};

