import {Action, createReducer, on} from '@ngrx/store';
import {
    findSectionCodeByCodeSuccessAction,
    findSectionCodesSuccessAction,
    findPagedSectionCodesSuccessAction
} from '@app/registry/section-codes/state/section-code.action';
import {SectionCodeState, initState} from '@app/registry/section-codes/state/section-code.state';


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
