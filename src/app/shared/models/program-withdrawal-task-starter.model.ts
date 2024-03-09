import {Program} from "./program.model";


export interface ProgramWithdrawalTaskStarter {
    militaryId: string;
    program: Program;
}


export const initProgramWithdrawalDrafter: ProgramWithdrawalTaskStarter = {
    militaryId: "",
    program:undefined
};

