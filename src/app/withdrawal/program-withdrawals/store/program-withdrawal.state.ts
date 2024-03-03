import {
    initProgramWithdrawal,
    initProgramWithdrawalRecordResult, initProgramWithdrawalResult,
    initProgramWithdrawalTaskResult, initProgramWithdrawalTaskSummary,
    ProgramWithdrawal,
    ProgramWithdrawalRecordSummaryResult,
    ProgramWithdrawalResult,
    ProgramWithdrawalTaskSummary,
    ProgramWithdrawalTaskSummaryResult
} from '@app/shared/models/program-withdrawal.model';
import {initWithdrawalBudget, WithdrawalBudget} from "@app/shared/models/withdrawal-budget.model";

export interface ProgramWithdrawalState {
    programWithdrawalTaskResult: ProgramWithdrawalTaskSummaryResult;
    programWithdrawalTask: ProgramWithdrawalTaskSummary;
    programWithdrawalRecordResult: ProgramWithdrawalRecordSummaryResult;
    programWithdrawalResult: ProgramWithdrawalResult;
    programWithdrawal: ProgramWithdrawal;
    programWithdrawalAssignedTaskCount: number;
    programWithdrawalPooledTaskCount: number;
    programWithdrawalBudget: WithdrawalBudget;
}

export const initState: ProgramWithdrawalState = {
    programWithdrawalTaskResult: initProgramWithdrawalTaskResult,
    programWithdrawalTask: initProgramWithdrawalTaskSummary,
    programWithdrawalRecordResult: initProgramWithdrawalRecordResult,
    programWithdrawalResult: initProgramWithdrawalResult,
    programWithdrawal: initProgramWithdrawal,
    programWithdrawalAssignedTaskCount: 0,
    programWithdrawalPooledTaskCount: 0,
    programWithdrawalBudget: initWithdrawalBudget,
};
