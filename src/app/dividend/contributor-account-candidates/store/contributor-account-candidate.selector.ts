import {createSelector} from '@ngrx/store';
import {selectDividendModuleState} from "@app/dividend/dividend.state";

export const selectContributorAccountCandidateState = createSelector(selectDividendModuleState, state => state.contributorAccountCandidateState);
export const selectContributorAccountCandidateResult = createSelector(selectContributorAccountCandidateState, state => state.contributorAccountCandidateResult);
