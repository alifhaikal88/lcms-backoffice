import {ActionReducerMap, createFeatureSelector} from '@ngrx/store';

import {AppState} from '@app/core/core.state';
import {HajjWithdrawalState} from "@app/withdrawal/hajj-withdrawals/store/hajj-withdrawal.state";
import {hajjWithdrawalReducer} from "@app/withdrawal/hajj-withdrawals/store/hajj-withdrawal.reducer";
import {ProgramWithdrawal} from "@app/shared/models/program-withdrawal.model";
import {ProgramState} from "@app/withdrawal/programs/state/program.state";
import {programReducer} from "@app/withdrawal/programs/state/program.reducer";
import {programWithdrawalReducer} from "@app/withdrawal/program-withdrawals/store/program-withdrawal.reducer";
import {ProgramWithdrawalState} from "@app/withdrawal/program-withdrawals/store/program-withdrawal.state";
import {WithdrawalBudgetState} from "@app/withdrawal/withdrawal-budgets/state/withdrawal-budget.state";
import {withdrawalBudgetReducer} from "@app/withdrawal/withdrawal-budgets/state/withdrawal-budget.reducer";

export const FEATURE_NAME = 'withdrawal';
export const selectWithdrawalModuleState = createFeatureSelector<WithdrawalModuleState>(
    FEATURE_NAME
);

export interface WithdrawalModuleState {
    withdrawalBudgetState: WithdrawalBudgetState;
    programState: ProgramState;
    programWithdrawalState: ProgramWithdrawalState;
    hajjWithdrawalState: HajjWithdrawalState;
}

export const reducers: ActionReducerMap<WithdrawalModuleState> = {
    withdrawalBudgetState:withdrawalBudgetReducer,
    programState: programReducer,
    programWithdrawalState: programWithdrawalReducer,
    hajjWithdrawalState: hajjWithdrawalReducer,
};

export interface State extends AppState {
    withdrawal: WithdrawalModuleState;
}
