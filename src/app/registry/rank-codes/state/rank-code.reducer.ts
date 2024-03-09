import {Action, createReducer, on} from '@ngrx/store';
import {
    findPagedRankCodesSuccessAction,
    findRankCodeByCodeSuccessAction,
    findRankCodesSuccessAction
} from '@app/registry/rank-codes/state/rank-code.action';
import {initState, RankCodeState} from '@app/registry/rank-codes/state/rank-code.state';


const reducer = createReducer(
    initState,
    on(findPagedRankCodesSuccessAction, (state, result) => {
        return {...state, rankCodeResult: result};
    }),
    on(findRankCodeByCodeSuccessAction, (state, rankCode) => {
        return {...state, rankCode};
    }),
    on(findRankCodesSuccessAction, (state, {rankCodes}) => {
        return {...state, rankCodes};
    }),
);

export function rankCodeReducer(state: RankCodeState | undefined, action: Action) {
    return reducer(state, action);
}
