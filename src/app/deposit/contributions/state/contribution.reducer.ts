import {Action, createReducer, on} from '@ngrx/store';
import {
    findPagedContributionsSuccessAction, findContributionByIdSuccessAction
} from "@app/deposit/contributions/state/contribution.action";
import {initState, ContributionState} from "@app/deposit/contributions/state/contribution.state";


const reducer = createReducer(
    initState,
    on(findPagedContributionsSuccessAction, (state, result) => {
        return {...state, contributionResult: result};
    }),
    on(findContributionByIdSuccessAction, (state, contribution) => {
        return {...state, contribution: {...contribution}};
    }),
);

export function contributionReducer(state: ContributionState | undefined, action: Action) {
    return reducer(state, action);
}
