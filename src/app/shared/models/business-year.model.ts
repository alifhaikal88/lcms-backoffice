import {MetaObject} from '@app/shared/models/meta-object.model';
import {BusinessYearStatus} from "@app/shared/models/business-year-status.enum";

export interface BusinessYear extends MetaObject {
    code: string;
    description: string;
    year:number;
    endDate: Date;
    startDate: Date;
    yearStatus:BusinessYearStatus;
}

export interface BusinessYearResult {
    data: BusinessYear[];
    totalSize: number;
    page: number;
}

export const initBusinessYear: BusinessYear = {
    yearStatus: undefined,
    year: 0,
    endDate: undefined, startDate: undefined,
    id: null,
    code: "",
    description: ""


};

export const initBusinessYears: BusinessYear[] = [];

export const initBusinessYearResult: BusinessYearResult = {
    data: [], totalSize: 0, page: 0
};
