import {Action, createReducer, on} from '@ngrx/store';
import {
    findRevisionCodeByCodeSuccessAction,
    findPagedRevisionCodesSuccessAction,
    lookupRevisionCodesSuccessAction
} from '@app/registry/revision-codes/store/revision-code.action';
import {RevisionCodeState, initState} from '@app/registry/revision-codes/store/revision-code.state';


const reducer = createReducer(
    initState,
    on(findPagedRevisionCodesSuccessAction, (state, result) => {
        return {...state, revisionCodeResult: result};
    }),
    on(lookupRevisionCodesSuccessAction, (state, {choices}) => {
        return {...state, revisionCodeChoices:choices};
    }),
    on(findRevisionCodeByCodeSuccessAction, (state, revisionCode) => {
        return {...state, revisionCode};
    }),
);

export function revisionCodeReducer(state: RevisionCodeState | undefined, action: Action) {
    return reducer(state, action);
}
