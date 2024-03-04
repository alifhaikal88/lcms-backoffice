import {MetaObject} from '@app/shared/models/meta-object.model';
import {BusinessDayType} from "@app/shared/models/business-day-type.enum";

export interface BusinessDay extends MetaObject {
    uuid: string;
    code: string;
    description: string;
    remarks: string;
    businessDate: Date;
    dayType: BusinessDayType;
}

export interface BusinessDayResult {
    data: BusinessDay[];
    totalSize: number;
    page: number;
}

export const initBusinessDay: BusinessDay = {
    uuid: "",
    code: "",
    createdDate: undefined,
    dayType: BusinessDayType.WEEKDAY,
    description: "",
    id: undefined,
    label: "",
    metaState: undefined,
    modifiedDate: undefined,
    remarks: "",
    businessDate: undefined
};

export const initBusinessDays: BusinessDay[] = [];

export const initBusinessDayResult: BusinessDayResult = {
    data: [], totalSize: 0, page: 0
};
