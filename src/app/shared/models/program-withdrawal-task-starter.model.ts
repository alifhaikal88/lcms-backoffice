import {Program} from "./program.model";


export interface ProgramWithdrawalTaskStarter {
    militaryNo: string;
    program: Program;
}


export const initProgramWithdrawalDrafter: ProgramWithdrawalTaskStarter = {
    militaryNo: "",
    program:undefined
};

