import {MetaObject} from "@app/shared/models/meta-object.model";
import {Partner} from "@app/shared/models/partner.model";

export interface PartnerStatement extends MetaObject{
    debit: number;
    credit:number;
    runningTotal:number;
    postedDate:Date;
    partner: Partner;
}

export interface PartnerStatementResult {
    data: PartnerStatement[];
    totalSize: number;
    page: number;
}

export const initPartnerStatement: PartnerStatement = {
    credit: 0, debit: 0, partner: undefined, postedDate: undefined, runningTotal: 0
};

export const initPartnerStatements: PartnerStatement[] = [];

export const initPartnerStatementResult: PartnerStatementResult = {
    data: [], totalSize: 0, page: 0
};
