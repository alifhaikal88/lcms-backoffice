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
import {DividendState} from "@app/dividend/dividends/store/dividend.state";
import {dividendReducer} from "@app/dividend/dividends/store/dividend.reducer";

export const FEATURE_NAME = 'dividend';
export const selectDividendModuleState = createFeatureSelector<DividendModuleState>(
    FEATURE_NAME
);

export interface DividendModuleState {
    contributorAccountCandidateState: ContributorAccountCandidateState;
    dividendCalculationState: DividendCalculationState;
    dividendState: DividendState;
}

export const reducers: ActionReducerMap<DividendModuleState> = {
    contributorAccountCandidateState: contributorAccountCandidateReducer,
    dividendCalculationState: dividendCalculationReducer,
    dividendState: dividendReducer,
};

export interface State extends AppState {
    dividend: DividendModuleState;
}
