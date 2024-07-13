import {createSelector} from '@ngrx/store';
import {selectPaymentModuleState} from '@app/payment/payment.state';

export const selectPartnerGarnishmentState = createSelector(selectPaymentModuleState, state => state.partnerGarnishmentState);
export const selectPartnerGarnishmentResult = createSelector(selectPartnerGarnishmentState, state => state.partnerGarnishmentResult);
export const selectPartnerGarnishment = createSelector(selectPartnerGarnishmentState, state => state.partnerGarnishment);
export const selectPartnerGarnishmentTaskCount = createSelector(selectPartnerGarnishmentState, state => state.partnerGarnishmentTaskCount);
export const selectPartnerGarnishmentAssignedTaskResult = createSelector(selectPartnerGarnishmentState, state => state.partnerGarnishmentTaskResult);
export const selectPartnerGarnishmentPooledTaskResult = createSelector(selectPartnerGarnishmentState, state => state.partnerGarnishmentTaskResult);
export const selectPartnerGarnishmentTask = createSelector(selectPartnerGarnishmentState, state => state.partnerGarnishmentTask);
export const selectPartnerGarnishmentRecordResult = createSelector(selectPartnerGarnishmentState, state => state.partnerGarnishmentRecordResult);
export const selectPartnerGarnishmentTransactions = createSelector(selectPartnerGarnishmentState, state => state.partnerGarnishmentTransactions);
export const selectPartnerGarnishmentDocuments = createSelector(selectPartnerGarnishmentState, state => state.partnerGarnishmentDocuments);
