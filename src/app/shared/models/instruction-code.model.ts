import {MetaObject} from '@app/shared/models/meta-object.model';

export interface InstructionCode extends MetaObject {
    code: string;
    description: string;
}

export interface InstructionCodeResult {
    data: InstructionCode[];
    totalSize: number;
    page: number;
}

export const initInstructionCode: InstructionCode = {
    id: null,
    code: "",
    description: "",
};

export const initInstructionCodes: InstructionCode[] = [];

export const initInstructionCodeResult: InstructionCodeResult = {
    data: [], totalSize: 0, page: 0
};
