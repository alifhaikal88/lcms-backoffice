import {MetaObject} from '@app/shared/models/meta-object.model';
import {DayType} from "@app/shared/models/day-type.enum";

export interface Day extends MetaObject {
    code: string;
    description: string;
    remarks: string;
    calendarDate: Date;
    dayType: DayType;
}

export interface DayResult {
    data: Day[];
    totalSize: number;
    page: number;
}

export const initDay: Day = {
    code: "",
    createdDate: undefined,
    dayType: DayType.WEEKDAY,
    description: "",
    id: undefined,
    label: "",
    metaState: undefined,
    modifiedDate: undefined,
    remarks: "",
    calendarDate: undefined
};

export const initDays: Day[] = [];

export const initDayResult: DayResult = {
    data: [], totalSize: 0, page: 0
};
