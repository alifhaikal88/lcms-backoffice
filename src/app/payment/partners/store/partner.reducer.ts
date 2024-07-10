import {Action, createReducer, on} from '@ngrx/store';
import {initState, PartnerState} from "@app/payment/partners/store/partner.state";
import {
    findPagedPartnersSuccessAction,
    findPagedPartnerStatementsSuccessAction,
    findPartnerByIdSuccessAction,
    findPartnerByUuidSuccessAction,
    lookupPartnersSuccessAction
} from "@app/payment/partners/store/partner.action";


const reducer = createReducer(
    initState,
    on(findPagedPartnersSuccessAction, (state, result) => {
        return {...state, partnerResult: result};
    }),
    on(findPartnerByIdSuccessAction, (state, partner) => {
        return {...state, partner: {...partner}};
    }),
    on(findPartnerByUuidSuccessAction, (state, partner) => {
        return {...state, partner: {...partner}};
    }),
    on(lookupPartnersSuccessAction, (state, {choices}) => {
        return {...state, partnerChoices: choices};
    }),
    on(findPagedPartnerStatementsSuccessAction, (state, result) => {
        return {...state, partnerStatementResult: result};
    }),
);

export function partnerReducer(state: PartnerState | undefined, action: Action) {
    return reducer(state, action);
}
