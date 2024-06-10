import {Program} from "@app/shared/models/program.model";


export interface ProgramWithdrawalEligibilityChecker {
    militaryNo: string;
    program: Program;
}


export const initProgramWithdrawalEligibilityChecker: ProgramWithdrawalEligibilityChecker = {
    program: undefined,
    militaryNo: ""
};

