import {FlowState} from '@app/shared/models/flow-state.enum';
import {Task} from '@app/shared/models/task.model';
import {FlowObject} from '@app/shared/models/flow-object.model';
import {Record} from '@app/shared/models/record.model';
import {initFlowData} from "@app/shared/models/flow-data.model";
import {BusinessMonth} from "@app/shared/models/business-month.model";
import {BusinessYear} from "@app/shared/models/business-year.model";

export interface MonthlyClosing extends FlowObject {
    totalBalance:number;
    totalDeposit:number;
    totalWithdrawal:number;
    closingMonth: BusinessMonth;
    closingYear: BusinessYear;
    openingMonth: BusinessMonth;
    openingYear: BusinessYear;
}

export interface MonthlyClosingResult {
    totalSize: number;
    data: MonthlyClosing[];
}

export interface MonthlyClosingRecordSummary extends Record {
    title: string;
    flowState: FlowState;
}

export interface MonthlyClosingSearchSummary {
    referenceNo: string;
    description: string;
    title: string;
}

export interface MonthlyClosingSearchSummaryResult {
    totalSize: number;
    data: MonthlyClosingSearchSummary[];
}

export interface MonthlyClosingRecordSummaryResult {
    totalSize: number;
    data: MonthlyClosingRecordSummary[];
}

export interface MonthlyClosingTaskSummary extends Task {
    document: MonthlyClosing;
    referenceNo: string;
    description: string;
    closingMonth: BusinessMonth;
    closingYear: BusinessYear;
    openingMonth: BusinessMonth;
    openingYear: BusinessYear;
}

export interface MonthlyClosingTaskSummaryResult {
    totalSize: number;
    data: MonthlyClosingTaskSummary[];
}

export const initMonthlyClosingResult: MonthlyClosingResult = {
    data: [], totalSize: 0
};

export const initMonthlyClosingTaskResult: MonthlyClosingTaskSummaryResult = {
    data: [], totalSize: 0
};

export const initMonthlyClosingRecordResult: MonthlyClosingRecordSummaryResult = {
    data: [], totalSize: 0
};

export const initMonthlyClosing: MonthlyClosing = {
    uuid: "",
    totalBalance: 0, totalDeposit: 0, totalWithdrawal: 0,
    closingMonth: undefined,
    closingYear: undefined,
    description: "",
    flowData: undefined,
    flowState: undefined,
    openingMonth: undefined,
    openingYear: undefined,
    referenceNo: "",
    sourceNo: ""
};

export const initMonthlyClosings: MonthlyClosing[] = [];

export const initMonthlyClosingTaskSummary: MonthlyClosingTaskSummary = {
    uuid: "",
    assignee: "",
    candidate: "",
    closingMonth: undefined,
    closingYear: undefined,
    description: "",
    document: undefined,
    flowData: undefined,
    flowState: undefined,
    openingMonth: undefined,
    openingYear: undefined,
    referenceNo: "",
    sourceNo: "",
    taskId: "",
    taskName: ""
};
