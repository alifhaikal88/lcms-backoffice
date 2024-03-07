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

export interface DividendSimulationState {
    dividendSimulationTaskResult: DividendSimulationTaskSummaryResult;
    dividendSimulationTask: DividendSimulationTaskSummary;
    dividendSimulationRecordResult: DividendSimulationRecordSummaryResult;
    dividendSimulationResult: DividendSimulationResult;
    dividendSimulation: DividendSimulation;
    dividendSimulationAssignedTaskCount: number;
    dividendSimulationPooledTaskCount: number;
}

export const initState: DividendSimulationState = {
    dividendSimulationTaskResult: initDividendSimulationTaskResult,
    dividendSimulationTask: initDividendSimulationTaskSummary,
    dividendSimulationRecordResult: initDividendSimulationRecordResult,
    dividendSimulationResult: initDividendSimulationResult,
    dividendSimulation: initDividendSimulation,
    dividendSimulationAssignedTaskCount: 0,
    dividendSimulationPooledTaskCount: 0,
};
