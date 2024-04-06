import {
    DividendCalculation,
    DividendCalculationRecordSummaryResult,
    DividendCalculationResult,
    DividendCalculationTaskSummary,
    DividendCalculationTaskSummaryResult,
    initDividendCalculation,
    initDividendCalculationRecordResult,
    initDividendCalculationResult,
    initDividendCalculationTaskResult,
    initDividendCalculationTaskSummary
} from '@app/shared/models/dividend-calculation.model';
import {
    DividendCalculationOption,
    initDividendCalculationOptions
} from "@app/shared/models/dividend-calculation-option.model";
import {
    DividendCalculationCandidate,
    initDividendCalculationCandidates
} from "@app/shared/models/dividend-calculation-candidate.model";
import {
    DividendCalculationCandidateSummary,
    initDividendCalculationCandidateSummaries
} from "@app/shared/models/dividend-calculation-candidate-summary.model";
import {
    DividendCalculationPayoutSummary,
    initDividendCalculationPayoutSummaries
} from "@app/shared/models/dividend-calculation-payout-summary.model";

export interface DividendCalculationState {
    dividendCalculationTaskResult: DividendCalculationTaskSummaryResult;
    dividendCalculationTask: DividendCalculationTaskSummary;
    dividendCalculationRecordResult: DividendCalculationRecordSummaryResult;
    dividendCalculationResult: DividendCalculationResult;
    dividendCalculation: DividendCalculation;
    dividendCalculationAssignedTaskCount: number;
    dividendCalculationPooledTaskCount: number;
    dividendCalculationCandidates: DividendCalculationCandidate[];
    dividendCalculationCandidateSummaries: DividendCalculationCandidateSummary[];
    dividendCalculationPayoutSummaries: DividendCalculationPayoutSummary[];
    dividendCalculationOptions: DividendCalculationOption[];
}

export const initState: DividendCalculationState = {
    dividendCalculationTaskResult: initDividendCalculationTaskResult,
    dividendCalculationTask: initDividendCalculationTaskSummary,
    dividendCalculationRecordResult: initDividendCalculationRecordResult,
    dividendCalculationResult: initDividendCalculationResult,
    dividendCalculation: initDividendCalculation,
    dividendCalculationAssignedTaskCount: 0,
    dividendCalculationPooledTaskCount: 0,
    dividendCalculationCandidates: initDividendCalculationCandidates,
    dividendCalculationCandidateSummaries: initDividendCalculationCandidateSummaries,
    dividendCalculationPayoutSummaries: initDividendCalculationPayoutSummaries,
    dividendCalculationOptions: initDividendCalculationOptions,
};
