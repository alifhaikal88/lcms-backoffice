import {Action, createReducer, on} from '@ngrx/store';
import {
    findPagedContributionInstructionsSuccessAction
} from "@app/registry/contribution-instructions/store/contribution-instruction.action";
import {
    ContributionInstructionState, initState
} from "@app/registry/contribution-instructions/store/contribution-instruction.state";


const reducer = createReducer(
    initState,
    on(findPagedContributionInstructionsSuccessAction, (state, result) => {
        return {...state, contributionInstructionResult: result};
    }),
    // on(findContributionByIdSuccessActionccessAction, (state, instruction) => {
    //     return {...state, contributionInstruction: {...instruction}};
    // }),
);

export function contributionInstructionReducer(state: ContributionInstructionState | undefined, action: Action) {
    return reducer(state, action);
}
