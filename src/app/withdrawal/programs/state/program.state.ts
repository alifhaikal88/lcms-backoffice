import {
    initProgramResult,
    initProgram,
    Program,
    ProgramResult, initPrograms
} from '@app/shared/models/program.model';

export interface ProgramState {
    programResult: ProgramResult;
    programChoices: Program[];
    program: Program;
}

export const initState: ProgramState = {
    programResult: initProgramResult,
    programChoices: initPrograms,
    program: initProgram,
};
