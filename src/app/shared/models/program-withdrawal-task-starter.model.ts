import {Program} from "./program.model";


export interface ProgramWithdrawalTaskStarter {
    armyNo: string;
    program: Program;
}


export const initProgramWithdrawalDrafter: ProgramWithdrawalTaskStarter = {
    armyNo: "",
    program:undefined
};

