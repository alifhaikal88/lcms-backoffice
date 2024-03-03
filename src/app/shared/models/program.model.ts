import {MetaObject} from '@app/shared/models/meta-object.model';
import {ContributionAccountType} from "@app/shared/models/contribution-account-type.enum";
import {AccountCode} from "@app/shared/models/account-code.model";

export interface Program extends MetaObject {
    code: string;
    description: string;
    amountLimit: number;
    accountAge: number;
    limitAmount:number;
    accountBalance:number;
    accountType: ContributionAccountType;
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
    accountBalance: 0, accountCode: undefined, limitAmount: 0,
    accountAge: 0, accountType: undefined, amountLimit: 0,
    id: null,
    code: "",
    description: ""

};

export const initPrograms: Program[] = [];

export const initProgramResult: ProgramResult = {
    data: [], totalSize: 0, page: 0
};
