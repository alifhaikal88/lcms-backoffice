import {EligibilityCode} from "@app/shared/models/eligibility-code.model";
import {WithdrawalType} from "@app/shared/models/withdrawal-type.enum";


export interface WithdrawalEligibilityResult {
    militaryId: string;
    accountNo: string;
    accountUuid: string;
    withdrawalType: WithdrawalType;
    eligible: boolean;
    eligibilityCodes: EligibilityCode[];
}


export const initWithdrawalEligibilityResult: WithdrawalEligibilityResult = {
    accountNo: "", accountUuid: "",
    eligibilityCodes: [], eligible: false, withdrawalType: undefined,
    militaryId: ""
};

