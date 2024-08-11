import {
    InstructionCode,
    InstructionCodeResult,
    initInstructionCode,
    initInstructionCodeResult,
    initInstructionCodes
} from '@app/shared/models/instruction-code.model';

export interface InstructionCodeState {
    instructionCodeResult: InstructionCodeResult;
    instructionCodes: InstructionCode[];
    instructionCode: InstructionCode;
}

export const initState: InstructionCodeState = {
    instructionCode: initInstructionCode,
    instructionCodes: initInstructionCodes,
    instructionCodeResult: initInstructionCodeResult,
};
