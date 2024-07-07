import {ContributionCode} from "@app/shared/models/contribution-code.model";
import {Contributor} from "@app/shared/models/contributor.model";
import {MetaObject} from "@app/shared/models/meta-object.model";
import {ContributorAccount} from "@app/shared/models/contributor-account.model";
import {Partner} from "@app/shared/models/partner.model";

export interface PartnerEntry extends MetaObject{
    debit: number;
    credit:number;
    runningTotal:number;
    postedDate:Date;
    partner: Partner;
}

export interface PartnerEntryResult {
    data: PartnerEntry[];
    totalSize: number;
    page: number;
}

export const initPartnerEntry: PartnerEntry = {
    credit: 0, debit: 0, partner: undefined, postedDate: undefined, runningTotal: 0
};

export const initPartnerEntries: PartnerEntry[] = [];

export const initPartnerEntryResult: PartnerEntryResult = {
    data: [], totalSize: 0, page: 0
};
