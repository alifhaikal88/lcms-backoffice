import {Action, createReducer, on} from '@ngrx/store';
import {
    findDividendByUuidSuccessAction,
    findPagedDividendsSuccessAction
} from "@app/dividend/dividends/store/dividend.action";
import {DividendState, initState} from "@app/dividend/dividends/store/dividend.state";


const reducer = createReducer(
    initState,
    on(findPagedDividendsSuccessAction, (state, result) => {
        return {...state, dividendResult: result};
    }),
    on(findDividendByUuidSuccessAction, (state, dividend) => {
        return {...state, dividend: {...dividend}};
    }),
);

export function dividendReducer(state: DividendState | undefined, action: Action) {
    return reducer(state, action);
}
