import {MetaObject} from '@app/shared/models/meta-object.model';
import {ContributionAccountAllocation} from "@app/shared/models/contribution-account-type.enum";
import {AccountCode} from "@app/shared/models/account-code.model";

export interface Program extends MetaObject {
    code: string;
    description: string;
    accountAge: number;
    entitledAmount:number;
    accountBalance:number;
    accountAllocation: ContributionAccountAllocation;
    accountCode:AccountCode;
    startDate: Date;
    endDate:Date;
}

export interface ProgramResult {
    data: Program[];
    totalSize: number;
    page: number;
}

export const initProgram: Program = {
    endDate: undefined, startDate: undefined,
    accountBalance: 0, accountCode: undefined, entitledAmount: 0,
    accountAge: 0, accountAllocation: undefined,
    id: null,
    code: "",
    description: ""

};

export const initPrograms: Program[] = [];

export const initProgramResult: ProgramResult = {
    data: [], totalSize: 0, page: 0
};
