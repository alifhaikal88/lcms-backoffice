import {ActionReducerMap, createFeatureSelector} from '@ngrx/store';

import {AppState} from '@app/core/core.state';
import {EducationWithdrawalState} from "@app/withdrawal/education-withdrawals/store/education-withdrawal.state";
import {educationWithdrawalReducer} from "@app/withdrawal/education-withdrawals/store/education-withdrawal.reducer";
import {ProgramState} from "@app/withdrawal/programs/state/program.state";
import {programReducer} from "@app/withdrawal/programs/state/program.reducer";
import {programWithdrawalReducer} from "@app/withdrawal/program-withdrawals/store/program-withdrawal.reducer";
import {ProgramWithdrawalState} from "@app/withdrawal/program-withdrawals/store/program-withdrawal.state";
import {WithdrawalBudgetState} from "@app/withdrawal/withdrawal-budgets/state/withdrawal-budget.state";
import {withdrawalBudgetReducer} from "@app/withdrawal/withdrawal-budgets/state/withdrawal-budget.reducer";
import {WithdrawalChecklistState} from "@app/withdrawal/withdrawal-checklists/state/withdrawal-checklist.state";
import {withdrawalChecklistReducer} from "@app/withdrawal/withdrawal-checklists/state/withdrawal-checklist.reducer";
import {HajjWithdrawalState} from "@app/withdrawal/hajj-withdrawals/store/hajj-withdrawal.state";
import {hajjWithdrawalReducer} from "@app/withdrawal/hajj-withdrawals/store/hajj-withdrawal.reducer";
import {HousingWithdrawalState} from "@app/withdrawal/housing-withdrawals/store/housing-withdrawal.state";
import {housingWithdrawalReducer} from "@app/withdrawal/housing-withdrawals/store/housing-withdrawal.reducer";

export const FEATURE_NAME = 'withdrawal';
export const selectWithdrawalModuleState = createFeatureSelector<WithdrawalModuleState>(
    FEATURE_NAME
);

export interface WithdrawalModuleState {
    withdrawalBudgetState: WithdrawalBudgetState;
    withdrawalChecklistState: WithdrawalChecklistState;
    programState: ProgramState;
    programWithdrawalState: ProgramWithdrawalState;
    hajjWithdrawalState: HajjWithdrawalState;
    educationWithdrawalState: EducationWithdrawalState;
    housingWithdrawalState: HousingWithdrawalState;
}

export const reducers: ActionReducerMap<WithdrawalModuleState> = {
    withdrawalBudgetState: withdrawalBudgetReducer,
    withdrawalChecklistState: withdrawalChecklistReducer,
    programState: programReducer,
    programWithdrawalState: programWithdrawalReducer,
    hajjWithdrawalState: hajjWithdrawalReducer,
    educationWithdrawalState: educationWithdrawalReducer,
    housingWithdrawalState: housingWithdrawalReducer,
};

export interface State extends AppState {
    withdrawal: WithdrawalModuleState;
}
