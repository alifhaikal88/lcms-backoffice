import {createSelector} from '@ngrx/store';
import {selectPaymentModuleState} from "@app/payment/payment.state";

export const selectPartnerState = createSelector(selectPaymentModuleState, state => state.partnerState);
export const selectPartnerResult = createSelector(selectPartnerState, state => state.partnerResult);
export const selectPartner = createSelector(selectPartnerState, state => state.partner);
export const selectPartnerChoices = createSelector(selectPartnerState, state => state.partnerChoices);
export const selectpartnerStatementResult = createSelector(selectPartnerState, state => state.partnerStatementResult);
