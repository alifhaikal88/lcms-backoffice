import {Action, createReducer, on} from '@ngrx/store';
import {
    findPagedUniversityCodesSuccessAction,
    findUniversityCodeByCodeSuccessAction,
    lookupUniversityCodesSuccessAction
} from '@app/withdrawal/university-codes/state/university-code.action';
import {initState, UniversityCodeState} from '@app/withdrawal/university-codes/state/university-code.state';


const reducer = createReducer(
    initState,
    on(findPagedUniversityCodesSuccessAction, (state, result) => {
        return {...state, universityCodeResult: result};
    }),
    on(findUniversityCodeByCodeSuccessAction, (state, universityCode) => {
        return {...state, universityCode};
    }),
    on(lookupUniversityCodesSuccessAction, (state, {choices}) => {
        return {...state, universityCodeChoices: choices};
    }),
);

export function universityCodeReducer(state: UniversityCodeState | undefined, action: Action) {
    return reducer(state, action);
}
