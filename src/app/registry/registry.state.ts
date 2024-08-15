import {ActionReducerMap, createFeatureSelector} from '@ngrx/store';

import {AppState} from '@app/core/core.state';
import {SectionCodeState} from "@app/registry/section-codes/store/section-code.state";
import {UnitCodeState} from "@app/registry/unit-codes/store/unit-code.state";
import {RankCodeState} from "@app/registry/rank-codes/store/rank-code.state";
import {ContributionCodeState} from "@app/registry/contribution-codes/store/contribution-code.state";
import {ContributorState} from "@app/registry/contributors/store/contributor.state";
import {ContributorAccountState} from "@app/registry/contributor-accounts/store/contributor-account.state";
import {ContributorRevisionState} from "@app/registry/contributor-revisions/store/contributor-revision.state";
import {ContributionRevisionState} from "@app/registry/contribution-revisions/store/contribution-revision.state";
import {sectionCodeReducer} from "@app/registry/section-codes/store/section-code.reducer";
import {unitCodeReducer} from "@app/registry/unit-codes/store/unit-code.reducer";
import {contributionCodeReducer} from "@app/registry/contribution-codes/store/contribution-code.reducer";
import {rankCodeReducer} from "@app/registry/rank-codes/store/rank-code.reducer";
import {contributorReducer} from "@app/registry/contributors/store/contributor.reducer";
import {contributorAccountReducer} from "@app/registry/contributor-accounts/store/contributor-account.reducer";
import {contributorRevisionReducer} from "@app/registry/contributor-revisions/store/contributor-revision.reducer";
import {contributionRevisionReducer} from "@app/registry/contribution-revisions/store/contribution-revision.reducer";
import {RevisionCodeState} from "@app/registry/revision-codes/store/revision-code.state";
import {revisionCodeReducer} from "@app/registry/revision-codes/store/revision-code.reducer";
import {ContributorServiceState} from "@app/registry/contributor-services/store/contributor-service.state";
import {contributorServiceReducer} from "@app/registry/contributor-services/store/contributor-service.reducer";
import {DischargeCodeState} from "@app/registry/discharge-codes/store/discharge-code.state";
import {eosCodeReducer} from "@app/registry/eos-codes/store/eos-code.reducer";
import {dischargeCodeReducer} from "@app/registry/discharge-codes/store/discharge-code.reducer";
import {EosCodeState} from "@app/registry/eos-codes/store/eos-code.state";
import {InstructionCodeState} from "@app/registry/instruction-codes/store/instruction-code.state";
import {instructionCodeReducer} from "@app/registry/instruction-codes/store/instruction-code.reducer";
import {
    ContributionInstructionState
} from "@app/registry/contribution-instructions/store/contribution-instruction.state";
import {
    contributionInstructionReducer
} from "@app/registry/contribution-instructions/store/contribution-instruction.reducer";

export const FEATURE_NAME = 'registry';
export const selectRegistryModuleState = createFeatureSelector<RegistryModuleState>(
    FEATURE_NAME
);

export interface RegistryModuleState {
    eosCodeState: EosCodeState;
    dischargeCodeState: DischargeCodeState;
    sectionCodeState: SectionCodeState;
    unitCodeState: UnitCodeState;
    rankCodeState: RankCodeState;
    revisionCodeState: RevisionCodeState;
    instructionCodeState: InstructionCodeState;
    contributionCodeState: ContributionCodeState;
    contributorState: ContributorState;
    contributorServiceState: ContributorServiceState;
    contributorAccountState: ContributorAccountState;
    contributionInstructionState: ContributionInstructionState;
    contributorRevisionState: ContributorRevisionState;
    contributionRevisionState: ContributionRevisionState;
}

export const reducers: ActionReducerMap<RegistryModuleState> = {
    eosCodeState: eosCodeReducer,
    dischargeCodeState: dischargeCodeReducer,
    sectionCodeState: sectionCodeReducer,
    unitCodeState: unitCodeReducer,
    rankCodeState: rankCodeReducer,
    revisionCodeState: revisionCodeReducer,
    instructionCodeState: instructionCodeReducer,
    contributionCodeState: contributionCodeReducer,
    contributorState: contributorReducer,
    contributorServiceState: contributorServiceReducer,
    contributorAccountState: contributorAccountReducer,
    contributionInstructionState: contributionInstructionReducer,
    contributorRevisionState: contributorRevisionReducer,
    contributionRevisionState: contributionRevisionReducer,
};

export interface State extends AppState {
    registry: RegistryModuleState;
}
