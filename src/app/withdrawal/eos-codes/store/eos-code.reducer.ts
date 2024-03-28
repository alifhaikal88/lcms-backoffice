import {Action, createReducer, on} from '@ngrx/store';
import {
    findEosCodeByCodeSuccessAction,
    findPagedEosCodesSuccessAction,
    lookupEosCodesSuccessAction
} from '@app/withdrawal/eos-codes/store/eos-code.action';
import {EosCodeState, initState} from '@app/withdrawal/eos-codes/store/eos-code.state';


const reducer = createReducer(
    initState,
    on(findPagedEosCodesSuccessAction, (state, result) => {
        return {...state, eosCodeResult: result};
    }),
    on(findEosCodeByCodeSuccessAction, (state, eosCode) => {
        return {...state, eosCode};
    }),
    on(lookupEosCodesSuccessAction, (state, {choices}) => {
        return {...state, eosCodeChoices: choices};
    }),
);

export function eosCodeReducer(state: EosCodeState | undefined, action: Action) {
    return reducer(state, action);
}
