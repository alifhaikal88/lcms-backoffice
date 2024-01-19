import {Action, createReducer, on} from '@ngrx/store';
import {
    findPagedStateCodesSuccessAction,
    findStateCodeByCodeSuccessAction,
    findStateCodesSuccessAction
} from '@app/common/state-codes/state/state-code.action';
import {initState, StateCodeState} from '@app/common/state-codes/state/state-code.state';


const reducer = createReducer(
    initState,
    on(findPagedStateCodesSuccessAction, (state, result) => {
        return {...state, stateCodeResult: result};
    }),
    on(findStateCodeByCodeSuccessAction, (state, statecode) => {
        return {...state, statecode};
    }),
    on(findStateCodesSuccessAction, (state, {stateCodes}) => {
        return {...state, stateCodes};
    }),
);

export function stateCodeReducer(state: StateCodeState | undefined, action: Action) {
    return reducer(state, action);
}
