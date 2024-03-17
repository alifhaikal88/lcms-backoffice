import {EligibilityCode} from "@app/shared/models/eligibility-code.model";
import {WithdrawalType} from "@app/shared/models/withdrawal-type.enum";

export interface EducationWithdrawalEligibilityChecker {
    militaryId: string;
}


export const initEducationWithdrawalEligibilityChecker: EducationWithdrawalEligibilityChecker = {
    militaryId: ""
};

