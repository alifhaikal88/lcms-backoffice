import {DischargeCode} from "@app/shared/models/discharge-code.model";
import {EosCode} from "@app/shared/models/eos-code.model";


export interface ContributorServiceBatdReviser {
    affinLoan: boolean;
    governmentDebt: boolean;
    affinLoanAmount: number;
    governmentDebtAmount: number;
    verifiedDays: number;
    unverifiedDays: number;
    dischargeCode: DischargeCode;
    eosCode: EosCode;
}


export const initContributorServiceBatdReviser: ContributorServiceBatdReviser = {
    unverifiedDays: 0, verifiedDays: 0,
    affinLoan: false,
    affinLoanAmount: 0,
    dischargeCode: undefined,
    eosCode: undefined,
    governmentDebt: false,
    governmentDebtAmount: 0
};

