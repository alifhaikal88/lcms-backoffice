import {Action, createReducer, on} from '@ngrx/store';
import {
    findEscalationCodeByCodeSuccessAction,
    findPagedEscalationCodesSuccessAction,
    lookupEscalationCodesSuccessAction
} from '@app/withdrawal/escalation-codes/store/escalation-code.action';
import {EscalationCodeState, initState} from '@app/withdrawal/escalation-codes/store/escalation-code.state';


const reducer = createReducer(
    initState,
    on(findPagedEscalationCodesSuccessAction, (state, result) => {
        return {...state, escalationCodeResult: result};
    }),
    on(findEscalationCodeByCodeSuccessAction, (state, escalationCode) => {
        return {...state, escalationCode};
    }),
    on(lookupEscalationCodesSuccessAction, (state, {choices}) => {
        return {...state, escalationCodeChoices: choices};
    }),
);

export function escalationCodeReducer(state: EscalationCodeState | undefined, action: Action) {
    return reducer(state, action);
}
