import {FlowState} from '@app/shared/models/flow-state.enum';
import {Task} from '@app/shared/models/task.model';
import {FlowObject} from '@app/shared/models/flow-object.model';
import {Record} from '@app/shared/models/record.model';
import {initFlowData} from "@app/shared/models/flow-data.model";
import {BusinessMonth} from "@app/shared/models/business-month.model";
import {BusinessYear} from "@app/shared/models/business-year.model";

export interface DividendSimulation extends FlowObject {
    totalBalance:number;
    totalDeposit:number;
    totalWithdrawal:number;
    closingMonth: BusinessMonth;
    closingYear: BusinessYear;
    openingMonth: BusinessMonth;
    openingYear: BusinessYear;
}

export interface DividendSimulationResult {
    totalSize: number;
    data: DividendSimulation[];
}

export interface DividendSimulationRecordSummary extends Record {
    title: string;
    flowState: FlowState;
}

export interface DividendSimulationSearchSummary {
    referenceNo: string;
    description: string;
    title: string;
}

export interface DividendSimulationSearchSummaryResult {
    totalSize: number;
    data: DividendSimulationSearchSummary[];
}

export interface DividendSimulationRecordSummaryResult {
    totalSize: number;
    data: DividendSimulationRecordSummary[];
}

export interface DividendSimulationTaskSummary extends Task {
    document: DividendSimulation;
    referenceNo: string;
    description: string;
    closingMonth: BusinessMonth;
    closingYear: BusinessYear;
    openingMonth: BusinessMonth;
    openingYear: BusinessYear;
}

export interface DividendSimulationTaskSummaryResult {
    totalSize: number;
    data: DividendSimulationTaskSummary[];
}

export const initDividendSimulationResult: DividendSimulationResult = {
    data: [], totalSize: 0
};

export const initDividendSimulationTaskResult: DividendSimulationTaskSummaryResult = {
    data: [], totalSize: 0
};

export const initDividendSimulationRecordResult: DividendSimulationRecordSummaryResult = {
    data: [], totalSize: 0
};

export const initDividendSimulation: DividendSimulation = {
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

export const initDividendSimulations: DividendSimulation[] = [];

export const initDividendSimulationTaskSummary: DividendSimulationTaskSummary = {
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
