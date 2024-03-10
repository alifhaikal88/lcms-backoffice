import {ActionReducerMap, createFeatureSelector} from '@ngrx/store';

import {AppState} from '@app/core/core.state';
import {SectionCodeState} from "@app/registry/section-codes/state/section-code.state";
import {UnitCodeState} from "@app/registry/unit-codes/state/unit-code.state";
import {RankCodeState} from "@app/registry/rank-codes/state/rank-code.state";
import {ContributionCodeState} from "@app/registry/contribution-codes/state/contribution-code.state";
import {ContributorState} from "@app/registry/contributors/state/contributor.state";
import {ContributorAccountState} from "@app/registry/contributor-accounts/state/contributor-account.state";
import {ContributorRevisionState} from "@app/registry/contributor-revisions/store/contributor-revision.state";
import {ContributionRevisionState} from "@app/registry/contribution-revisions/store/contribution-revision.state";
import {sectionCodeReducer} from "@app/registry/section-codes/state/section-code.reducer";
import {unitCodeReducer} from "@app/registry/unit-codes/state/unit-code.reducer";
import {contributionCodeReducer} from "@app/registry/contribution-codes/state/contribution-code.reducer";
import {rankCodeReducer} from "@app/registry/rank-codes/state/rank-code.reducer";
import {contributorReducer} from "@app/registry/contributors/state/contributor.reducer";
import {contributorAccountReducer} from "@app/registry/contributor-accounts/state/contributor-account.reducer";
import {contributorRevisionReducer} from "@app/registry/contributor-revisions/store/contributor-revision.reducer";
import {contributionRevisionReducer} from "@app/registry/contribution-revisions/store/contribution-revision.reducer";

export const FEATURE_NAME = 'registry';
export const selectRegistryModuleState = createFeatureSelector<RegistryModuleState>(
    FEATURE_NAME
);

export interface RegistryModuleState {
    sectionCodeState: SectionCodeState;
    unitCodeState: UnitCodeState;
    rankCodeState: RankCodeState;
    contributionCodeState: ContributionCodeState;
    contributorState: ContributorState;
    contributorAccountState: ContributorAccountState;
    contributorRevisionState: ContributorRevisionState;
    contributionRevisionState: ContributionRevisionState;
}

export const reducers: ActionReducerMap<RegistryModuleState> = {
    sectionCodeState: sectionCodeReducer,
    unitCodeState: unitCodeReducer,
    rankCodeState: rankCodeReducer,
    contributionCodeState: contributionCodeReducer,
    contributorState: contributorReducer,
    contributorAccountState: contributorAccountReducer,
    contributorRevisionState: contributorRevisionReducer,
    contributionRevisionState: contributionRevisionReducer,
};

export interface State extends AppState {
    registry: RegistryModuleState;
}
