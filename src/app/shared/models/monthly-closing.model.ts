import {FlowState} from '@app/shared/models/flow-state.enum';
import {Task} from '@app/shared/models/task.model';
import {FlowObject} from '@app/shared/models/flow-object.model';
import {Record} from '@app/shared/models/record.model';
import {initFlowData} from "@app/shared/models/flow-data.model";
import {BusinessMonth} from "@app/shared/models/business-month.model";
import {BusinessYear} from "@app/shared/models/business-year.model";

export interface MonthlyClosing extends FlowObject {
    month: BusinessMonth;
    year: BusinessYear;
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
    month: BusinessMonth;
    year: BusinessYear;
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
    month: undefined, year: undefined,
    cancelComment: "",
    createdDate: undefined,
    description: "",
    flowData: undefined,
    flowState: undefined,
    id: undefined,
    label: "",
    metaState: undefined,
    modifiedDate: undefined,
    queryComment: "",
    queryFlowState: undefined,
    referenceNo: "",
    removeComment: "",
    sourceNo: ""
};

export const initMonthlyClosings: MonthlyClosing[] = [];

export const initMonthlyClosingTaskSummary: MonthlyClosingTaskSummary = {
    cancelComment: "",
    candidate: "",
    createdDate: undefined,
    label: "",
    metaState: undefined,
    modifiedDate: undefined,
    queryComment: "",
    queryFlowState: undefined,
    removeComment: "",
    id: null,
    taskId: "",
    taskName: "",
    assignee: "",
    referenceNo: "",
    sourceNo: "",
    description: "",
    document: initMonthlyClosing,
    flowData: initFlowData,
    flowState: FlowState.DRAFTED,
    // extended
    month: undefined,
    year: undefined
};
