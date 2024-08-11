import {DischargeCode} from "@app/shared/models/discharge-code.model";
import {EosCode} from "@app/shared/models/eos-code.model";


export interface ContributorServiceServiceDeclarationReviser {
    affinLoan: boolean;
    governmentDebt: boolean;
    governmentDebtAmount: number;
    verifiedDays: number;
    unverifiedDays: number;
    dischargeCode: DischargeCode;
    eosCode: EosCode;
}


export const initContributorServiceServiceDeclarationReviser: ContributorServiceServiceDeclarationReviser = {
    unverifiedDays: 0, verifiedDays: 0,
    affinLoan: false,
    dischargeCode: undefined,
    eosCode: undefined,
    governmentDebt: false,
    governmentDebtAmount: 0
};

