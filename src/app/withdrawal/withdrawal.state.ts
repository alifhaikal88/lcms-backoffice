import {ActionReducerMap, createFeatureSelector} from '@ngrx/store';

import {AppState} from '@app/core/core.state';
import {EducationWithdrawalState} from "@app/withdrawal/education-withdrawals/store/education-withdrawal.state";
import {educationWithdrawalReducer} from "@app/withdrawal/education-withdrawals/store/education-withdrawal.reducer";
import {ProgramState} from "@app/withdrawal/programs/store/program.state";
import {programReducer} from "@app/withdrawal/programs/store/program.reducer";
import {programWithdrawalReducer} from "@app/withdrawal/program-withdrawals/store/program-withdrawal.reducer";
import {ProgramWithdrawalState} from "@app/withdrawal/program-withdrawals/store/program-withdrawal.state";
import {WithdrawalBudgetState} from "@app/withdrawal/withdrawal-budgets/store/withdrawal-budget.state";
import {withdrawalBudgetReducer} from "@app/withdrawal/withdrawal-budgets/store/withdrawal-budget.reducer";
import {WithdrawalChecklistState} from "@app/withdrawal/withdrawal-checklists/store/withdrawal-checklist.state";
import {withdrawalChecklistReducer} from "@app/withdrawal/withdrawal-checklists/store/withdrawal-checklist.reducer";
import {HajjWithdrawalState} from "@app/withdrawal/hajj-withdrawals/store/hajj-withdrawal.state";
import {hajjWithdrawalReducer} from "@app/withdrawal/hajj-withdrawals/store/hajj-withdrawal.reducer";
import {HousingWithdrawalState} from "@app/withdrawal/housing-withdrawals/store/housing-withdrawal.state";
import {housingWithdrawalReducer} from "@app/withdrawal/housing-withdrawals/store/housing-withdrawal.reducer";
import {EligibilityCodeState} from "@app/withdrawal/eligibility-codes/store/eligibility-code.state";
import {eligibilityCodeReducer} from "@app/withdrawal/eligibility-codes/store/eligibility-code.reducer";
import {UniversityCodeState} from "@app/withdrawal/university-codes/store/university-code.state";
import {universityCodeReducer} from "@app/withdrawal/university-codes/store/university-code.reducer";
import {
    WithdrawalConfigurationState
} from "@app/withdrawal/withdrawal-configurations/store/withdrawal-configuration.state";
import {
    withdrawalConfigurationReducer
} from "@app/withdrawal/withdrawal-configurations/store/withdrawal-configuration.reducer";
import {withdrawalAmendmentReducer} from "@app/withdrawal/withdrawal-amendments/store/withdrawal-amendment.reducer";
import {WithdrawalAmendmentState} from "@app/withdrawal/withdrawal-amendments/store/withdrawal-amendment.state";
import {withdrawalReducer} from "@app/withdrawal/withdrawals/store/withdrawal.reducer";
import {WithdrawalState} from "@app/withdrawal/withdrawals/store/withdrawal.state";
import {
    withdrawalCancellationReducer
} from "@app/withdrawal/withdrawal-cancellations/store/withdrawal-cancellation.reducer";
import {
    WithdrawalCancellationState
} from "@app/withdrawal/withdrawal-cancellations/store/withdrawal-cancellation.state";
import {EosWithdrawalState} from "@app/withdrawal/eos-withdrawals/store/eos-withdrawal.state";
import {eosWithdrawalReducer} from "@app/withdrawal/eos-withdrawals/store/eos-withdrawal.reducer";
import {DormantWithdrawalState} from "@app/withdrawal/dormant-withdrawals/store/dormant-withdrawal.state";
import {dormantWithdrawalReducer} from "@app/withdrawal/dormant-withdrawals/store/dormant-withdrawal.reducer";

export const FEATURE_NAME = 'withdrawal';
export const selectWithdrawalModuleState = createFeatureSelector<WithdrawalModuleState>(
    FEATURE_NAME
);

export interface WithdrawalModuleState {
    eligibilityCodeState: EligibilityCodeState;
    universityCodeState: UniversityCodeState;
    withdrawalConfigurationState: WithdrawalConfigurationState;
    withdrawalBudgetState: WithdrawalBudgetState;
    withdrawalChecklistState: WithdrawalChecklistState;
    programState: ProgramState;
    withdrawalState: WithdrawalState;
    programWithdrawalState: ProgramWithdrawalState;
    hajjWithdrawalState: HajjWithdrawalState;
    educationWithdrawalState: EducationWithdrawalState;
    housingWithdrawalState: HousingWithdrawalState;
    eosWithdrawalState: EosWithdrawalState;
    dormantWithdrawalState: DormantWithdrawalState;
    withdrawalAmendmentState: WithdrawalAmendmentState;
    withdrawalCancellationState: WithdrawalCancellationState;
}

export const reducers: ActionReducerMap<WithdrawalModuleState> = {
    eligibilityCodeState: eligibilityCodeReducer,
    universityCodeState: universityCodeReducer,
    withdrawalConfigurationState: withdrawalConfigurationReducer,
    withdrawalBudgetState: withdrawalBudgetReducer,
    withdrawalChecklistState: withdrawalChecklistReducer,
    programState: programReducer,
    withdrawalState: withdrawalReducer,
    programWithdrawalState: programWithdrawalReducer,
    hajjWithdrawalState: hajjWithdrawalReducer,
    educationWithdrawalState: educationWithdrawalReducer,
    housingWithdrawalState: housingWithdrawalReducer,
    eosWithdrawalState: eosWithdrawalReducer,
    dormantWithdrawalState: dormantWithdrawalReducer,
    withdrawalAmendmentState: withdrawalAmendmentReducer,
    withdrawalCancellationState: withdrawalCancellationReducer,
};

export interface State extends AppState {
    withdrawal: WithdrawalModuleState;
}
