import {Action, createReducer, on} from '@ngrx/store';
import {
    findContributionByIdSuccessAction,
    findPagedContributionsSuccessAction
} from "@app/deposit/contributions/store/contribution.action";
import {ContributionState, initState} from "@app/deposit/contributions/store/contribution.state";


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
