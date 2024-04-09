import {ActionReducerMap, createFeatureSelector} from '@ngrx/store';

import {AppState} from '@app/core/core.state';
import {DividendCalculationState} from "@app/dividend/dividend-calculations/store/dividend-calculation.state";
import {dividendCalculationReducer} from "@app/dividend/dividend-calculations/store/dividend-calculation.reducer";
import {
    ContributorAccountCandidateState
} from "@app/dividend/contributor-account-candidates/store/contributor-account-candidate.state";
import {
    contributorAccountCandidateReducer
} from "@app/dividend/contributor-account-candidates/store/contributor-account-candidate.reducer";

export const FEATURE_NAME = 'dividend';
export const selectDividendModuleState = createFeatureSelector<DividendModuleState>(
    FEATURE_NAME
);

export interface DividendModuleState {
    contributorAccountCandidateState: ContributorAccountCandidateState;
    dividendCalculationState: DividendCalculationState;
}

export const reducers: ActionReducerMap<DividendModuleState> = {
    contributorAccountCandidateState: contributorAccountCandidateReducer,
    dividendCalculationState: dividendCalculationReducer,
};

export interface State extends AppState {
    dividend: DividendModuleState;
}
