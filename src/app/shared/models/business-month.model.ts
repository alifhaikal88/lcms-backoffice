import {MetaObject} from '@app/shared/models/meta-object.model';
import {BusinessYear} from "@app/shared/models/business-year.model";

export interface BusinessMonth extends MetaObject {
    code: string;
    description: string;
    month: number;
    endDate: Date;
    startDate: Date;
    year: BusinessYear;
}

export interface BusinessMonthResult {
    data: BusinessMonth[];
    totalSize: number;
    page: number;
}

export const initBusinessMonth: BusinessMonth = {
    month: 0,
    endDate: undefined, startDate: undefined, year: undefined,
    id: null,
    code: "",
    description: ""
};

export const initBusinessMonths: BusinessMonth[] = [];

export const initBusinessMonthResult: BusinessMonthResult = {
    data: [], totalSize: 0, page: 0
};
