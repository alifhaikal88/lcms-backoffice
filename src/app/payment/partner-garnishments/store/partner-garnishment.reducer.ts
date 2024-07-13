import {Action, createReducer, on} from '@ngrx/store';
import {
    countPartnerGarnishmentTaskSuccessAction,
    findArchivedPartnerGarnishmentsSuccessAction,
    findAssignedPartnerGarnishmentsSuccessAction,
    findPagedPartnerGarnishmentsSuccessAction,
    findPartnerGarnishmentByReferenceNoSuccessAction,
    findPartnerGarnishmentDocumentsSuccessAction,
    findPartnerGarnishmentTaskByTaskIdSuccessAction,
    findPartnerGarnishmentTransactionsSuccessAction,
    findPooledPartnerGarnishmentsSuccessAction,
    loadPartnerGarnishmentAction,
} from '@app/payment/partner-garnishments/store/partner-garnishment.action';
import {initState, PartnerGarnishmentState} from '@app/payment/partner-garnishments/store/partner-garnishment.state';


const reducer = createReducer(
    initState,
    on(findPagedPartnerGarnishmentsSuccessAction, (state, result) => {
        return {...state, partnerGarnishmentResult: result};
    }),
    on(findAssignedPartnerGarnishmentsSuccessAction, (state, result) => {
        return {...state, partnerGarnishmentTaskResult: result};
    }),
    on(findPooledPartnerGarnishmentsSuccessAction, (state, result) => {
        return {...state, partnerGarnishmentTaskResult: result};
    }),
    on(findArchivedPartnerGarnishmentsSuccessAction, (state, result) => {
        return {...state, partnerGarnishmentRecordResult: result};
    }),
    on(countPartnerGarnishmentTaskSuccessAction, (state, count) => {
        return {...state, partnerGarnishmentTaskCount: count};
    }),
    on(findPartnerGarnishmentTaskByTaskIdSuccessAction, (state, result) => {
        return {...state, partnerGarnishmentTask: result};
    }),
    on(loadPartnerGarnishmentAction, (state, result) => {
        return {...state, partnerGarnishment: result};
    }),
    on(findPartnerGarnishmentByReferenceNoSuccessAction, (state, result) => {
        return {...state, partnerGarnishment: result};
    }),
    on(findPartnerGarnishmentTransactionsSuccessAction, (state, {transactions}) => {
        return {...state, partnerGarnishmentTransactions: transactions};
    }),
    on(findPartnerGarnishmentDocumentsSuccessAction, (state, {documents}) => {
        return {...state, partnerGarnishmentDocuments: documents};
    }),
);

export function partnerGarnishmentReducer(state: PartnerGarnishmentState | undefined, action: Action) {
    return reducer(state, action);
}
