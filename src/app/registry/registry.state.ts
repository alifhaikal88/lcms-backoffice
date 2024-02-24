import {ActionReducerMap, createFeatureSelector} from '@ngrx/store';

import {AppState} from '@app/core/core.state';
import {contributorReducer} from "@app/registry/contributors/state/contributor.reducer";
import {ContributorState} from "@app/registry/contributors/state/contributor.state";
import {contributorEntryReducer} from "@app/registry/contributor-entries/state/contributor-entry.reducer";
import {ContributorEntryState} from "@app/registry/contributor-entries/state/contributor-entry.state";
import {ContributionCodeState} from "@app/registry/contribution-codes/state/contribution-code.state";
import {contributionCodeReducer} from "@app/registry/contribution-codes/state/contribution-code.reducer";
import {ContributorRevisionState} from "@app/registry/contributor-revisions/store/contributor-revision.state";
import {contributorRevisionReducer} from "@app/registry/contributor-revisions/store/contributor-revision.reducer";
import {UnitCodeState} from "@app/registry/unit-codes/state/unit-code.state";
import {PositionCodeState} from "@app/registry/position-codes/state/position-code.state";
import {sectionCodeReducer} from "@app/registry/section-codes/state/section-code.reducer";
import {positionCodeReducer} from "@app/registry/position-codes/state/position-code.reducer";
import {unitCodeReducer} from "@app/registry/unit-codes/state/unit-code.reducer";
import {SectionCodeState} from "@app/registry/section-codes/state/section-code.state";
import {ContributionRevisionState} from "@app/registry/contribution-revisions/store/contribution-revision.state";
import {contributionRevisionReducer} from "@app/registry/contribution-revisions/store/contribution-revision.reducer";
import {ContributorAccountState} from "@app/registry/contributor-accounts/state/contributor-account.state";
import {contributorAccountReducer} from "@app/registry/contributor-accounts/state/contributor-account.reducer";

export const FEATURE_NAME = 'registry';
export const selectRegistryModuleState = createFeatureSelector<RegistryModuleState>(
    FEATURE_NAME
);

export interface RegistryModuleState {
    sectionCodeState: SectionCodeState;
    unitCodeState: UnitCodeState;
    positionCodeState: PositionCodeState;
    contributionCodeState: ContributionCodeState;
    contributorState: ContributorState;
    contributorAccountState: ContributorAccountState;
    contributorEntryState: ContributorEntryState; // todo: do we need this?
    contributorRevisionState: ContributorRevisionState;
    contributionRevisionState: ContributionRevisionState;
}

export const reducers: ActionReducerMap<RegistryModuleState> = {
    sectionCodeState: sectionCodeReducer,
    unitCodeState: unitCodeReducer,
    positionCodeState: positionCodeReducer,
    contributionCodeState: contributionCodeReducer,
    contributorState: contributorReducer,
    contributorAccountState: contributorAccountReducer,
    contributorEntryState: contributorEntryReducer, // todo: do we need this
    contributorRevisionState: contributorRevisionReducer,
    contributionRevisionState: contributionRevisionReducer,
};

export interface State extends AppState {
    registry: RegistryModuleState;
}
