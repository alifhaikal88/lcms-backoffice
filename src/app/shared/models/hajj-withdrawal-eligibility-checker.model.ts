import {EligibilityCode} from "@app/shared/models/eligibility-code.model";
import {WithdrawalType} from "@app/shared/models/withdrawal-type.enum";


export interface HajjWithdrawalEligibilityChecker {
    militaryId: string;
}


export const initHajjWithdrawalEligibilityChecker: HajjWithdrawalEligibilityChecker = {
    militaryId: ""
};

