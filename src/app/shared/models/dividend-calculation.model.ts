import {FlowState} from '@app/shared/models/flow-state.enum';
import {Task} from '@app/shared/models/task.model';
import {FlowObject} from '@app/shared/models/flow-object.model';
import {Record} from '@app/shared/models/record.model';
import {BusinessMonth} from "@app/shared/models/business-month.model";
import {BusinessYear} from "@app/shared/models/business-year.model";
import {DividendCalculationStatus} from "@app/shared/models/dividend-calculation-status.enum";
import {DividendCalculationOption} from "@app/shared/models/dividend-calculation-option.model";

export interface DividendCalculation extends FlowObject {
    totalDividendAmount: number;
    totalBonusAmount: number;
    declaredDate: Date;
    year: BusinessYear;
    calculationStatus: DividendCalculationStatus;
    selectedOption: DividendCalculationOption;
}

export interface DividendCalculationResult {
    totalSize: number;
    data: DividendCalculation[];
}

export interface DividendCalculationRecordSummary extends Record {
    title: string;
    flowState: FlowState;
}

export interface DividendCalculationSearchSummary {
    referenceNo: string;
    description: string;
    title: string;
}

export interface DividendCalculationSearchSummaryResult {
    totalSize: number;
    data: DividendCalculationSearchSummary[];
}

export interface DividendCalculationRecordSummaryResult {
    totalSize: number;
    data: DividendCalculationRecordSummary[];
}

export interface DividendCalculationTaskSummary extends Task {
    document: DividendCalculation;
    referenceNo: string;
    description: string;
    closingMonth: BusinessMonth;
    closingYear: BusinessYear;
    openingMonth: BusinessMonth;
    openingYear: BusinessYear;
}

export interface DividendCalculationTaskSummaryResult {
    totalSize: number;
    data: DividendCalculationTaskSummary[];
}

export const initDividendCalculationResult: DividendCalculationResult = {
    data: [], totalSize: 0
};

export const initDividendCalculationTaskResult: DividendCalculationTaskSummaryResult = {
    data: [], totalSize: 0
};

export const initDividendCalculationRecordResult: DividendCalculationRecordSummaryResult = {
    data: [], totalSize: 0
};

export const initDividendCalculation: DividendCalculation = {
    totalBonusAmount: 0,
    selectedOption: undefined,
    calculationStatus: undefined,
    declaredDate: undefined, totalDividendAmount: 0, year: undefined,
    uuid: "",
    description: "",
    flowdata: undefined,
    flowState: undefined,
    referenceNo: "",
    sourceNo: ""
};

export const initDividendCalculations: DividendCalculation[] = [];

export const initDividendCalculationTaskSummary: DividendCalculationTaskSummary = {
    uuid: "",
    assignee: "",
    candidate: "",
    closingMonth: undefined,
    closingYear: undefined,
    description: "",
    document: undefined,
    flowdata: undefined,
    flowState: undefined,
    openingMonth: undefined,
    openingYear: undefined,
    referenceNo: "",
    sourceNo: "",
    taskId: "",
    taskName: ""
};
