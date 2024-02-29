import {FlowState} from '@app/shared/models/flow-state.enum';
import {Task} from '@app/shared/models/task.model';
import {FlowObject} from '@app/shared/models/flow-object.model';
import {Record} from '@app/shared/models/record.model';
import {initFlowData} from "@app/shared/models/flow-data.model";
import {BusinessMonth} from "@app/shared/models/business-month.model";
import {BusinessYear} from "@app/shared/models/business-year.model";

export interface YearlyClosing extends FlowObject {
    closingMonth: BusinessMonth;
    closingYear: BusinessYear;
    openingMonth: BusinessMonth;
    openingYear: BusinessYear;
}

export interface YearlyClosingResult {
    totalSize: number;
    data: YearlyClosing[];
}

export interface YearlyClosingRecordSummary extends Record {
    title: string;
    flowState: FlowState;
}

export interface YearlyClosingSearchSummary {
    referenceNo: string;
    description: string;
    title: string;
}

export interface YearlyClosingSearchSummaryResult {
    totalSize: number;
    data: YearlyClosingSearchSummary[];
}

export interface YearlyClosingRecordSummaryResult {
    totalSize: number;
    data: YearlyClosingRecordSummary[];
}

export interface YearlyClosingTaskSummary extends Task {
    document: YearlyClosing;
    referenceNo: string;
    description: string;
    closingMonth: BusinessMonth;
    closingYear: BusinessYear;
    openingMonth: BusinessMonth;
    openingYear: BusinessYear;
}

export interface YearlyClosingTaskSummaryResult {
    totalSize: number;
    data: YearlyClosingTaskSummary[];
}

export const initYearlyClosingResult: YearlyClosingResult = {
    data: [], totalSize: 0
};

export const initYearlyClosingTaskResult: YearlyClosingTaskSummaryResult = {
    data: [], totalSize: 0
};

export const initYearlyClosingRecordResult: YearlyClosingRecordSummaryResult = {
    data: [], totalSize: 0
};

export const initYearlyClosing: YearlyClosing = {
    uuid: "",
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

export const initYearlyClosings: YearlyClosing[] = [];

export const initYearlyClosingTaskSummary: YearlyClosingTaskSummary = {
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
