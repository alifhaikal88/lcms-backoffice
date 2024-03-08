import {
    initDividendSimulation,
    initDividendSimulationRecordResult,
    initDividendSimulationResult,
    initDividendSimulationTaskResult,
    initDividendSimulationTaskSummary,
    DividendSimulation,
    DividendSimulationRecordSummaryResult,
    DividendSimulationResult,
    DividendSimulationTaskSummary,
    DividendSimulationTaskSummaryResult
} from '@app/shared/models/dividend-simulation.model';
import {
    DividendSimulationOption,
    initDividendSimulationOptions
} from "@app/shared/models/dividend-simulation-option.model";

export interface DividendSimulationState {
    dividendSimulationTaskResult: DividendSimulationTaskSummaryResult;
    dividendSimulationTask: DividendSimulationTaskSummary;
    dividendSimulationRecordResult: DividendSimulationRecordSummaryResult;
    dividendSimulationResult: DividendSimulationResult;
    dividendSimulation: DividendSimulation;
    dividendSimulationAssignedTaskCount: number;
    dividendSimulationPooledTaskCount: number;
    dividendSimulationOptions: DividendSimulationOption[];
}

export const initState: DividendSimulationState = {
    dividendSimulationTaskResult: initDividendSimulationTaskResult,
    dividendSimulationTask: initDividendSimulationTaskSummary,
    dividendSimulationRecordResult: initDividendSimulationRecordResult,
    dividendSimulationResult: initDividendSimulationResult,
    dividendSimulation: initDividendSimulation,
    dividendSimulationAssignedTaskCount: 0,
    dividendSimulationPooledTaskCount: 0,
    dividendSimulationOptions:initDividendSimulationOptions,
};
