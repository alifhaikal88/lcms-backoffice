import {Action, createReducer, on} from '@ngrx/store';
import {
    findContributorStatementsSuccessAction,
    findPagedContributorEntriesSuccessAction,
} from '@app/registry/contributor-entries/state/contributor-entry.action';
import {ContributorEntryState, initState} from '@app/registry/contributor-entries/state/contributor-entry.state';


const reducer = createReducer(
    initState,
    on(findPagedContributorEntriesSuccessAction, (state, result) => {
        return {...state, contributorEntryResult: result};
    }),
    on(findContributorStatementsSuccessAction, (state, {statements}) => {
        return {...state, contributorStatements: statements};
    })
);

export function contributorEntryReducer(state: ContributorEntryState | undefined, action: Action) {
    return reducer(state, action);
}
