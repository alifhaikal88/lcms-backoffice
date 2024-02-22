import {Action, createReducer, on} from '@ngrx/store';
import {
    findPagedUnitCodesSuccessAction,
    findUnitCodeByCodeSuccessAction,
    findUnitCodesSuccessAction
} from '@app/registry/unit-codes/state/unit-code.action';
import {initState, UnitCodeState} from '@app/registry/unit-codes/state/unit-code.state';


const reducer = createReducer(
    initState,
    on(findPagedUnitCodesSuccessAction, (state, result) => {
        return {...state, unitCodeResult: result};
    }),
    on(findUnitCodeByCodeSuccessAction, (state, unitCode) => {
        return {...state, unitCode};
    }),
    on(findUnitCodesSuccessAction, (state, {unitCodes}) => {
        return {...state, unitCodes};
    }),
);

export function unitCodeReducer(state: UnitCodeState | undefined, action: Action) {
    return reducer(state, action);
}
