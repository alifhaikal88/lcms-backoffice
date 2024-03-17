import {EligibilityCode} from "@app/shared/models/eligibility-code.model";
import {WithdrawalType} from "@app/shared/models/withdrawal-type.enum";
import {Program} from "@app/shared/models/program.model";


export interface ProgramWithdrawalEligibilityChecker {
    militaryId: string;
    program: Program;
}


export const initProgramWithdrawalEligibilityChecker: ProgramWithdrawalEligibilityChecker = {
    program: undefined,
    militaryId: ""
};

