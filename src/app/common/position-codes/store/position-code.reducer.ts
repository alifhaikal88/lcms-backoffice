import {Action, createReducer, on} from '@ngrx/store';
import {
    findPagedPositionCodesSuccessAction,
    findPositionCodeByCodeSuccessAction,
    lookupPositionCodesSuccessAction
} from '@app/common/position-codes/store/position-code.action';
import {initState, PositionCodeState} from '@app/common/position-codes/store/position-code.state';


const reducer = createReducer(
    initState,
    on(findPagedPositionCodesSuccessAction, (state, result) => {
        return {...state, positionCodeResult: result};
    }),
    on(findPositionCodeByCodeSuccessAction, (state, positionCode) => {
        return {...state, positionCode};
    }),
    on(lookupPositionCodesSuccessAction, (state, {choices}) => {
        return {...state, positionCodeChoices: choices};
    }),
);

export function positionCodeReducer(state: PositionCodeState | undefined, action: Action) {
    return reducer(state, action);
}
