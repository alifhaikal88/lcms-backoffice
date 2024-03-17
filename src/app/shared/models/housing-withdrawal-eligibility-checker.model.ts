import {EligibilityCode} from "@app/shared/models/eligibility-code.model";
import {WithdrawalType} from "@app/shared/models/withdrawal-type.enum";


export interface HousingWithdrawalEligibilityChecker {
    militaryId: string;
}


export const initHousingWithdrawalEligibilityChecker: HousingWithdrawalEligibilityChecker = {
    militaryId: ""
};

