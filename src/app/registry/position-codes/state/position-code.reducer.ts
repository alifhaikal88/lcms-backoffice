import {Action, createReducer, on} from '@ngrx/store';
import {
    findPositionCodeByCodeSuccessAction,
    findPositionCodesSuccessAction,
    findPagedPositionCodesSuccessAction
} from '@app/registry/position-codes/state/position-code.action';
import {PositionCodeState, initState} from '@app/registry/position-codes/state/position-code.state';


const reducer = createReducer(
    initState,
    on(findPagedPositionCodesSuccessAction, (state, result) => {
        return {...state, positionCodeResult: result};
    }),
    on(findPositionCodeByCodeSuccessAction, (state, positionCode) => {
        return {...state, positionCode};
    }),
    on(findPositionCodesSuccessAction, (state, {positionCodes}) => {
        return {...state, positionCodes};
    }),
);

export function positionCodeReducer(state: PositionCodeState | undefined, action: Action) {
    return reducer(state, action);
}
