import {Program} from "@app/shared/models/program.model";


export interface ProgramWithdrawalEligibilityChecker {
    militaryId: string;
    program: Program;
}


export const initProgramWithdrawalEligibilityChecker: ProgramWithdrawalEligibilityChecker = {
    program: undefined,
    militaryId: ""
};

