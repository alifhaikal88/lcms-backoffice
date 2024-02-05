import {ActionReducerMap, createFeatureSelector} from '@ngrx/store';

import {AppState} from '@app/core/core.state';
import {contributorReducer} from "@app/registry/contributors/state/contributor.reducer";
import {ContributorState} from "@app/registry/contributors/state/contributor.state";
import {contributorEntryReducer} from "@app/registry/contributor-entries/state/contributor-entry.reducer";
import {ContributorEntryState} from "@app/registry/contributor-entries/state/contributor-entry.state";
import {ContributorJournalState} from "@app/registry/contributor-journals/store/contributor-journal.state";
import {contributorJournalReducer} from "@app/registry/contributor-journals/store/contributor-journal.reducer";
import {ContributionCodeState} from "@app/registry/contribution-codes/state/contribution-code.state";
import {contributionCodeReducer} from "@app/registry/contribution-codes/state/contribution-code.reducer";

export const FEATURE_NAME = 'registry';
export const selectRegistryModuleState = createFeatureSelector<RegistryModuleState>(
    FEATURE_NAME
);

export interface RegistryModuleState {
    contributionCodeState: ContributionCodeState;
    contributorState: ContributorState;
    contributorEntryState: ContributorEntryState;
    contributorJournalState: ContributorJournalState;
}

export const reducers: ActionReducerMap<RegistryModuleState> = {
    contributionCodeState: contributionCodeReducer,
    contributorState: contributorReducer,
    contributorEntryState: contributorEntryReducer,
    contributorJournalState: contributorJournalReducer,
};

export interface State extends AppState {
    registry: RegistryModuleState;
}
