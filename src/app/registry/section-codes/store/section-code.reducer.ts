import {Action, createReducer, on} from '@ngrx/store';
import {
    findPagedSectionCodesSuccessAction,
    findSectionCodeByCodeSuccessAction,
    findSectionCodesSuccessAction
} from '@app/registry/section-codes/store/section-code.action';
import {initState, SectionCodeState} from '@app/registry/section-codes/store/section-code.state';


const reducer = createReducer(
    initState,
    on(findPagedSectionCodesSuccessAction, (state, result) => {
        return {...state, sectionCodeResult: result};
    }),
    on(findSectionCodeByCodeSuccessAction, (state, sectionCode) => {
        return {...state, sectionCode};
    }),
    on(findSectionCodesSuccessAction, (state, {sectionCodes}) => {
        return {...state, sectionCodes};
    }),
);

export function sectionCodeReducer(state: SectionCodeState | undefined, action: Action) {
    return reducer(state, action);
}
