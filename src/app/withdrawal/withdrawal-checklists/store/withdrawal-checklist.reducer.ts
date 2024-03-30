import {Action, createReducer, on} from '@ngrx/store';
import {
    findPagedWithdrawalChecklistsSuccessAction,
    findWithdrawalChecklistByIdSuccessAction,
    lookupWithdrawalChecklistsSuccessAction
} from "@app/withdrawal/withdrawal-checklists/store/withdrawal-checklist.action";
import {
    initState,
    WithdrawalChecklistState
} from "@app/withdrawal/withdrawal-checklists/store/withdrawal-checklist.state";


const reducer = createReducer(
    initState,
    on(findPagedWithdrawalChecklistsSuccessAction, (state, result) => {
        return {...state, withdrawalChecklistResult: result};
    }),
    on(lookupWithdrawalChecklistsSuccessAction, (state, {choices}) => {
        return {...state, withdrawalChecklistChoices: choices};
    }),
    on(findWithdrawalChecklistByIdSuccessAction, (state, channel) => {
        return {...state, withdrawalChecklist: {...channel}};
    }),
);

export function withdrawalChecklistReducer(state: WithdrawalChecklistState | undefined, action: Action) {
    return reducer(state, action);
}
