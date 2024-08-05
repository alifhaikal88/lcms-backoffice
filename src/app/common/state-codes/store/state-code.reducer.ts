import {Action, createReducer, on} from '@ngrx/store';
import {
    findPagedStateCodesSuccessAction,
    findStateCodeByCodeSuccessAction,
    lookupStateCodesSuccessAction
} from '@app/common/state-codes/store/state-code.action';
import {initState, StateCodeState} from '@app/common/state-codes/store/state-code.state';


const reducer = createReducer(
    initState,
    on(findPagedStateCodesSuccessAction, (state, result) => {
        return {...state, stateCodeResult: result};
    }),
    on(findStateCodeByCodeSuccessAction, (state, statecode) => {
        return {...state, statecode};
    }),
    on(lookupStateCodesSuccessAction, (state, {choices}) => {
        return {...state, stateCodeChoices: choices};
    }),
);

export function stateCodeReducer(state: StateCodeState | undefined, action: Action) {
    return reducer(state, action);
}
