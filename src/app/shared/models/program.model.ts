import {MetaObject} from '@app/shared/models/meta-object.model';
import {ContributionAccountType} from "@app/shared/models/contribution-account-type.enum";

export interface Program extends MetaObject {
    code: string;
    description: string;
    amountLimit: number;
    accountAge: number;
    accountType: ContributionAccountType;
}

export interface ProgramResult {
    data: Program[];
    totalSize: number;
    page: number;
}

export const initProgram: Program = {
    accountAge: 0, accountType: undefined, amountLimit: 0,
    id: null,
    code: "",
    description: ""

};

export const initPrograms: Program[] = [];

export const initProgramResult: ProgramResult = {
    data: [], totalSize: 0, page: 0
};
