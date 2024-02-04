import {Action, createReducer, on} from '@ngrx/store';
import {
    findUniversityCodeByCodeSuccessAction,
    findUniversityCodesSuccessAction,
    findPagedUniversityCodesSuccessAction
} from '@app/common/university-codes/state/university-code.action';
import {UniversityCodeState, initState} from '@app/common/university-codes/state/university-code.state';


const reducer = createReducer(
    initState,
    on(findPagedUniversityCodesSuccessAction, (state, result) => {
        return {...state, universityCodeResult: result};
    }),
    on(findUniversityCodeByCodeSuccessAction, (state, universityCode) => {
        return {...state, universityCode};
    }),
    on(findUniversityCodesSuccessAction, (state, {universityCodes}) => {
        return {...state, universityCodes};
    }),
);

export function universityCodeReducer(state: UniversityCodeState | undefined, action: Action) {
    return reducer(state, action);
}
